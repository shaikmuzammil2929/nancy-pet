"use client";

import React, { useEffect, useState } from "react";
import { Copy, Check, Trash2, AlertCircle } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import CloudinaryUploader from "@/components/admin/CloudinaryUploader";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

interface MediaRow {
  id: string;
  public_id: string;
  secure_url: string;
  resource_type: string;
  format: string | null;
  width: number | null;
  height: number | null;
  bytes: number | null;
  folder: string | null;
  created_at: string;
}

export default function AdminMediaPage() {
  const [assets, setAssets] = useState<MediaRow[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const loadAssets = async () => {
    const supabase = createSupabaseBrowserClient();
    const { data } = await supabase
      .from("media_assets")
      .select("*")
      .order("created_at", { ascending: false });
    setAssets((data || []) as MediaRow[]);
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const handleCopy = async (id: string, url: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleDelete = async (asset: MediaRow) => {
    setError("");
    if (!confirm(`Delete "${asset.public_id}" from Media Library?`)) return;
    const res = await fetch("/api/cloudinary/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        public_id: asset.public_id,
        secure_url: asset.secure_url,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || "Failed to delete asset.");
    } else {
      await loadAssets();
    }
  };

  return (
    <AdminShell
      title="Cloudinary Media Library"
      subtitle="Upload, preview, copy URLs, and safely manage all image & video assets"
    >
      <div className="space-y-5">
        <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5">
          <h2 className="font-serif-heading text-lg font-extrabold text-[#163018] mb-2">
            Upload New Assets
          </h2>
          <CloudinaryUploader
            accept="image/*,video/*"
            multiple
            folder="nancy-pet-grooming/library"
            label="Upload Images or Videos to Cloudinary"
            onUploaded={() => loadAssets()}
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-xs font-bold px-4 py-3 rounded-xl">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {assets.map((a) => (
            <div
              key={a.id}
              className="bg-white border border-[#E5DEC9] rounded-2xl overflow-hidden shadow-2xs flex flex-col"
            >
              <div className="aspect-square bg-[#F9F6EE]">
                {a.resource_type === "video" ? (
                  <video
                    src={a.secure_url}
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={a.secure_url}
                    alt={a.public_id}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold text-[#163018] truncate">
                    {a.public_id}
                  </p>
                  <p className="text-[10px] text-[#4A554A]">
                    {a.format?.toUpperCase() || a.resource_type}{" "}
                    {a.width && a.height ? `• ${a.width}×${a.height}` : ""}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleCopy(a.id, a.secure_url)}
                    className="flex-1 inline-flex items-center justify-center gap-1 bg-[#F9F6EE] border border-[#E5DEC9] text-[#1E4620] text-[11px] font-bold py-1.5 rounded-lg cursor-pointer"
                  >
                    {copiedId === a.id ? (
                      <>
                        <Check className="w-3 h-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy URL
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(a)}
                    className="p-1.5 rounded-lg bg-red-50 text-red-600 cursor-pointer"
                    title="Safe Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {assets.length === 0 && (
          <div className="bg-white border border-[#E5DEC9] rounded-2xl p-8 text-center text-xs text-[#4A554A]">
            No assets in Media Library yet. Upload your first image or video
            above.
          </div>
        )}
      </div>
    </AdminShell>
  );
}
