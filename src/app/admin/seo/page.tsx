"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import CloudinaryUploader from "@/components/admin/CloudinaryUploader";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

interface SeoRow {
  id: string;
  page_slug: string;
  seo_title: string;
  meta_description: string;
  keywords: string;
  canonical_url: string;
  og_image: string;
  og_title: string;
  og_description: string;
  robots: string;
}

export default function AdminSeoPage() {
  const [rows, setRows] = useState<SeoRow[]>([]);
  const [selectedSlug, setSelectedSlug] = useState("home");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    supabase
      .from("seo_metadata")
      .select("*")
      .order("page_slug")
      .then(({ data }) => setRows((data || []) as SeoRow[]));
  }, []);

  const current = rows.find((r) => r.page_slug === selectedSlug);

  const updateField = (field: keyof SeoRow, val: string) => {
    setRows((prev) =>
      prev.map((r) =>
        r.page_slug === selectedSlug ? { ...r, [field]: val } : r
      )
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!current) return;
    const supabase = createSupabaseBrowserClient();
    await supabase
      .from("seo_metadata")
      .update({
        seo_title: current.seo_title,
        meta_description: current.meta_description,
        keywords: current.keywords,
        canonical_url: current.canonical_url,
        og_image: current.og_image,
        og_title: current.og_title,
        og_description: current.og_description,
        robots: current.robots,
      })
      .eq("id", current.id);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AdminShell
      title="SEO Metadata Manager"
      subtitle="Manage page titles, meta descriptions, keywords, Open Graph & robots settings"
    >
      <div className="space-y-4 max-w-3xl">
        <div className="flex flex-wrap gap-1.5">
          {rows.map((r) => (
            <button
              key={r.page_slug}
              onClick={() => setSelectedSlug(r.page_slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize cursor-pointer ${
                selectedSlug === r.page_slug
                  ? "bg-[#1E4620] text-white"
                  : "bg-white border border-[#E5DEC9] text-[#163018]"
              }`}
            >
              {r.page_slug}
            </button>
          ))}
        </div>

        {current && (
          <form
            onSubmit={handleSave}
            className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3"
          >
            {saved && (
              <div className="flex items-center gap-2 bg-[#E9F3E6] border border-[#C6DFBF] text-[#1E4620] text-xs font-bold px-4 py-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4" />
                <span>SEO metadata saved!</span>
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                SEO Title
              </label>
              <input
                type="text"
                value={current.seo_title}
                onChange={(e) => updateField("seo_title", e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Meta Description
              </label>
              <textarea
                rows={2}
                value={current.meta_description}
                onChange={(e) =>
                  updateField("meta_description", e.target.value)
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Keywords
              </label>
              <input
                type="text"
                value={current.keywords}
                onChange={(e) => updateField("keywords", e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#1E4620] mb-1">
                  Canonical URL
                </label>
                <input
                  type="text"
                  value={current.canonical_url || ""}
                  onChange={(e) => updateField("canonical_url", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1E4620] mb-1">
                  Robots
                </label>
                <input
                  type="text"
                  value={current.robots}
                  onChange={(e) => updateField("robots", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
              </div>
            </div>
            <CloudinaryUploader
              folder="nancy-pet-grooming/seo"
              currentUrl={current.og_image}
              label="Upload Open Graph Image"
              onUploaded={(asset) => updateField("og_image", asset.secure_url)}
            />
            <button
              type="submit"
              className="bg-[#1E4620] text-white text-xs font-bold px-6 py-2.5 rounded-full cursor-pointer"
            >
              Save SEO Settings
            </button>
          </form>
        )}
      </div>
    </AdminShell>
  );
}
