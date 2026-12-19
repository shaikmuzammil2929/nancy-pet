"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  GripVertical,
  Plus,
  Trash2,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import CloudinaryUploader from "@/components/admin/CloudinaryUploader";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { logAdminActivity } from "@/lib/supabase/activityLog";

interface GalleryRow {
  id: string;
  title: string;
  category:
    | "Dogs & Cats"
    | "Before & After"
    | "Haircut & Styling"
    | "Grooming Centre"
    | "Videos"
    | "Customer Pets";
  media_type: "image" | "video";
  url: string;
  before_url: string | null;
  after_url: string | null;
  caption: string;
  is_featured: boolean;
  is_published: boolean;
  display_order: number;
}

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryRow[]>([]);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [form, setForm] = useState({
    title: "",
    category: "Dogs & Cats" as GalleryRow["category"],
    media_type: "image" as GalleryRow["media_type"],
    url: "",
    before_url: "",
    after_url: "",
    caption: "",
    is_featured: false,
    is_published: true,
  });
  const [feedback, setFeedback] = useState("");

  const loadGallery = async () => {
    const supabase = createSupabaseBrowserClient();
    const { data } = await supabase
      .from("gallery_items")
      .select("*")
      .order("display_order", { ascending: true });
    setItems((data || []) as GalleryRow[]);
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.url.trim()) return;
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("gallery_items").insert({
      title: form.title,
      category: form.category,
      media_type: form.media_type,
      url: form.url,
      before_url: form.before_url || null,
      after_url: form.after_url || null,
      caption: form.caption || form.title,
      is_featured: form.is_featured,
      is_published: form.is_published,
      display_order: items.length + 1,
    });
    if (!error) {
      await logAdminActivity({
        action: "CREATE_GALLERY_ITEM",
        entity_type: "gallery_items",
        details: { title: form.title },
      });
      setFeedback("Gallery item added!");
      setForm({
        title: "",
        category: "Dogs & Cats",
        media_type: "image",
        url: "",
        before_url: "",
        after_url: "",
        caption: "",
        is_featured: false,
        is_published: true,
      });
      await loadGallery();
    }
  };

  const handleDrop = async (targetIdx: number) => {
    if (dragIdx === null || dragIdx === targetIdx) return;
    const reordered = [...items];
    const [moved] = reordered.splice(dragIdx, 1);
    reordered.splice(targetIdx, 0, moved);
    setItems(reordered);
    setDragIdx(null);

    const supabase = createSupabaseBrowserClient();
    await Promise.all(
      reordered.map((item, idx) =>
        supabase
          .from("gallery_items")
          .update({ display_order: idx + 1 })
          .eq("id", item.id)
      )
    );
    setFeedback("Gallery order updated!");
  };

  const togglePublish = async (item: GalleryRow) => {
    const supabase = createSupabaseBrowserClient();
    await supabase
      .from("gallery_items")
      .update({ is_published: !item.is_published })
      .eq("id", item.id);
    await loadGallery();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this gallery item?")) return;
    const supabase = createSupabaseBrowserClient();
    await supabase.from("gallery_items").delete().eq("id", id);
    await loadGallery();
  };

  return (
    <AdminShell
      title="Gallery Manager"
      subtitle="Upload images/videos, manage Before & After pairs, and drag-and-drop reorder"
    >
      <div className="space-y-5">
        {feedback && (
          <div className="flex items-center gap-2 bg-[#E9F3E6] border border-[#C6DFBF] text-[#1E4620] text-xs font-bold px-4 py-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4" />
            <span>{feedback}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <form
            onSubmit={handleAdd}
            className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3 h-fit"
          >
            <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
              Add Gallery Item
            </h2>
            <input
              type="text"
              required
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as GalleryRow["category"],
                  })
                }
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              >
                <option value="Dogs & Cats">Dogs & Cats</option>
                <option value="Before & After">Before & After</option>
                <option value="Haircut & Styling">Haircut & Styling</option>
                <option value="Grooming Centre">Grooming Centre</option>
                <option value="Videos">Videos</option>
                <option value="Customer Pets">Customer Pets</option>
              </select>
              <select
                value={form.media_type}
                onChange={(e) =>
                  setForm({
                    ...form,
                    media_type: e.target.value as GalleryRow["media_type"],
                  })
                }
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                Primary Image / Video URL *
              </label>
              <input
                type="url"
                required
                placeholder="https://res.cloudinary.com/..."
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs mb-2"
              />
              <CloudinaryUploader
                accept="image/*,video/*"
                multiple
                folder="nancy-pet-grooming/gallery"
                currentUrl={form.url}
                label="Upload Image / Video"
                onUploaded={(asset) =>
                  setForm((prev) => ({
                    ...prev,
                    url: asset.secure_url,
                    media_type:
                      asset.resource_type === "video" ? "video" : "image",
                  }))
                }
              />
            </div>

            {form.category === "Before & After" && (
              <div className="space-y-2 pt-1 border-t border-[#F0EAE0]">
                <p className="text-[11px] font-bold text-[#8B6914]">
                  Before & After Pair URLs
                </p>
                <input
                  type="url"
                  placeholder="Before Image URL"
                  value={form.before_url}
                  onChange={(e) =>
                    setForm({ ...form, before_url: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
                <CloudinaryUploader
                  folder="nancy-pet-grooming/before-after"
                  label="Upload Before Photo"
                  onUploaded={(asset) =>
                    setForm((prev) => ({
                      ...prev,
                      before_url: asset.secure_url,
                    }))
                  }
                />
                <input
                  type="url"
                  placeholder="After Image URL"
                  value={form.after_url}
                  onChange={(e) =>
                    setForm({ ...form, after_url: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
                <CloudinaryUploader
                  folder="nancy-pet-grooming/before-after"
                  label="Upload After Photo"
                  onUploaded={(asset) =>
                    setForm((prev) => ({
                      ...prev,
                      after_url: asset.secure_url,
                    }))
                  }
                />
              </div>
            )}

            <input
              type="text"
              placeholder="Caption"
              value={form.caption}
              onChange={(e) => setForm({ ...form, caption: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />

            <button
              type="submit"
              className="w-full bg-[#1E4620] text-white text-xs font-bold py-2.5 rounded-full flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add to Gallery
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-2.5">
            <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
              Gallery Items ({items.length}) — Drag to Reorder
            </h2>
            <div className="space-y-2 max-h-[680px] overflow-y-auto">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => setDragIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDrop(idx)}
                  className="flex items-center justify-between gap-3 bg-[#F9F6EE] border border-[#E5DEC9] rounded-xl p-2.5 cursor-move"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <GripVertical className="w-4 h-4 text-[#8B6914] shrink-0" />
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-14 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#163018] truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#4A554A] truncate">
                        {item.category} • {item.media_type}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => togglePublish(item)}
                      className="p-2 rounded-full bg-white border border-[#E5DEC9] text-[#1E4620] cursor-pointer"
                    >
                      {item.is_published ? (
                        <Eye className="w-3.5 h-3.5" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-full bg-white border border-[#E5DEC9] text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
