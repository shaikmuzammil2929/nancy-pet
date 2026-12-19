import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { logAdminActivity } from "@/lib/supabase/activityLog";

export interface UploadedMediaAsset {
  id?: string;
  public_id: string;
  secure_url: string;
  resource_type: string;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  folder?: string;
}

export async function uploadToCloudinary(
  file: File,
  options?: {
    folder?: string;
    onProgress?: (percent: number) => void;
    usedIn?: string[];
  }
): Promise<UploadedMediaAsset> {
  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");

  if (!isImage && !isVideo) {
    throw new Error("Only image and video files are supported.");
  }

  const maxBytes = isVideo ? 50 * 1024 * 1024 : 10 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error(
      isVideo
        ? "Video file must be under 50 MB."
        : "Image file must be under 10 MB."
    );
  }

  const folder = options?.folder || "nancy-pet-grooming";

  // 1. Request upload config/signature from authenticated server endpoint
  const signRes = await fetch("/api/cloudinary/sign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ folder }),
  });

  if (!signRes.ok) {
    const err = await signRes.json().catch(() => ({}));
    throw new Error(err.error || "Not authorized to upload media.");
  }

  const signData = await signRes.json();
  const resourceType = isVideo ? "video" : "image";
  const uploadUrl = `https://api.cloudinary.com/v1_1/${signData.cloudName}/${resourceType}/upload`;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", signData.folder || folder);

  if (signData.mode === "signed") {
    formData.append("api_key", signData.apiKey);
    formData.append("timestamp", String(signData.timestamp));
    formData.append("signature", signData.signature);
  } else {
    formData.append("upload_preset", signData.uploadPreset);
  }

  // 2. Upload with XHR for real progress events
  const cloudinaryResult = await new Promise<Record<string, unknown>>(
    (resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", uploadUrl);

      xhr.upload.onprogress = (ev) => {
        if (ev.lengthComputable && options?.onProgress) {
          options.onProgress(Math.round((ev.loaded / ev.total) * 100));
        }
      };

      xhr.onload = () => {
        try {
          const parsed = JSON.parse(xhr.responseText);
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(parsed);
          } else {
            reject(
              new Error(
                parsed?.error?.message || "Cloudinary upload failed."
              )
            );
          }
        } catch {
          reject(new Error("Invalid response from Cloudinary."));
        }
      };

      xhr.onerror = () => reject(new Error("Network error during upload."));
      xhr.send(formData);
    }
  );

  const asset: UploadedMediaAsset = {
    public_id: String(cloudinaryResult.public_id),
    secure_url: String(cloudinaryResult.secure_url),
    resource_type: String(cloudinaryResult.resource_type || resourceType),
    format: cloudinaryResult.format ? String(cloudinaryResult.format) : undefined,
    width:
      typeof cloudinaryResult.width === "number"
        ? cloudinaryResult.width
        : undefined,
    height:
      typeof cloudinaryResult.height === "number"
        ? cloudinaryResult.height
        : undefined,
    bytes:
      typeof cloudinaryResult.bytes === "number"
        ? cloudinaryResult.bytes
        : undefined,
    folder,
  };

  // 3. Persist metadata in Supabase media_assets
  const supabase = createSupabaseBrowserClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: inserted, error: dbErr } = await supabase
    .from("media_assets")
    .upsert(
      {
        public_id: asset.public_id,
        secure_url: asset.secure_url,
        resource_type: asset.resource_type,
        format: asset.format || null,
        width: asset.width || null,
        height: asset.height || null,
        bytes: asset.bytes || null,
        folder: asset.folder || "nancy-pet-grooming",
        used_in: options?.usedIn || [],
        uploaded_by: user?.id || null,
      },
      { onConflict: "public_id" }
    )
    .select("id")
    .single();

  if (dbErr) {
    throw new Error(`Uploaded to Cloudinary, but DB save failed: ${dbErr.message}`);
  }

  await logAdminActivity({
    action: "UPLOAD_MEDIA",
    entity_type: "media_assets",
    entity_id: asset.public_id,
    details: { secure_url: asset.secure_url, resource_type: asset.resource_type },
  });

  return { ...asset, id: inserted?.id };
}
