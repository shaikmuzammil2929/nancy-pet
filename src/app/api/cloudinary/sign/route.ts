import { NextResponse, type NextRequest } from "next/server";
import crypto from "crypto";
import { requireServerAdmin } from "@/lib/supabase/adminAuth";

export async function POST(request: NextRequest) {
  const admin = await requireServerAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "na3x887f";
  const uploadPreset =
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "ml_default";
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  const body = await request.json().catch(() => ({}));
  const folder = String(body.folder || "nancy-pet-grooming");

  if (apiKey && apiSecret) {
    const timestamp = Math.round(Date.now() / 1000);
    const paramsToSign = `folder=${folder}&timestamp=${timestamp}`;
    const signature = crypto
      .createHash("sha1")
      .update(`${paramsToSign}${apiSecret}`)
      .digest("hex");

    return NextResponse.json({
      mode: "signed",
      cloudName,
      apiKey,
      timestamp,
      signature,
      folder,
    });
  }

  return NextResponse.json({
    mode: "unsigned",
    cloudName,
    uploadPreset,
    folder,
  });
}
