"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, X, CheckCircle2, AlertCircle } from "lucide-react";
import { uploadToCloudinary, UploadedMediaAsset } from "@/lib/cloudinaryUpload";

interface CloudinaryUploaderProps {
  onUploaded: (asset: UploadedMediaAsset) => void;
  accept?: string;
  multiple?: boolean;
  folder?: string;
  label?: string;
  currentUrl?: string;
}

export default function CloudinaryUploader({
  onUploaded,
  accept = "image/*",
  multiple = false,
  folder = "nancy-pet-grooming",
  label = "Upload to Cloudinary",
  currentUrl,
}: CloudinaryUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError("");
    setSuccess("");
    setUploading(true);
    setProgress(0);

    try {
      const list = Array.from(files);
      for (let i = 0; i < list.length; i++) {
        const asset = await uploadToCloudinary(list[i], {
          folder,
          onProgress: (p) => {
            const overall = Math.round(((i + p / 100) / list.length) * 100);
            setProgress(overall);
          },
        });
        onUploaded(asset);
      }
      setSuccess(`Uploaded ${list.length} file(s) successfully!`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        {currentUrl && (
          <img
            src={currentUrl}
            alt="Preview"
            className="w-14 h-14 rounded-xl object-cover border border-[#E5DEC9] bg-[#F9F6EE]"
          />
        )}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1E4620] hover:bg-[#163618] disabled:opacity-60 text-white text-xs font-bold cursor-pointer transition"
        >
          <UploadCloud className="w-4 h-4" />
          <span>{uploading ? `Uploading ${progress}%` : label}</span>
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </div>

      {uploading && (
        <div className="w-full h-2 bg-[#EFE8D8] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D4AF37] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="flex-1">{error}</span>
          <button type="button" onClick={() => setError("")}>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-1.5 text-xs text-[#1E4620] bg-[#E9F3E6] border border-[#C6DFBF] px-3 py-1.5 rounded-lg">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{success}</span>
        </div>
      )}
    </div>
  );
}
