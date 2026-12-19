"use client";

import React, { useEffect, useState } from "react";
import {
  Edit3,
  Eye,
  EyeOff,
  Plus,
  Search,
  Trash2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import CloudinaryUploader from "@/components/admin/CloudinaryUploader";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { logAdminActivity } from "@/lib/supabase/activityLog";

interface ServiceRow {
  id: string;
  slug: string;
  title: string;
  short_title: string | null;
  category: "Dog" | "Cat" | "Spa" | "Hygiene" | "Doorstep";
  pet_type: string;
  short_description: string;
  full_description: string;
  price: string;
  duration: string;
  image_url: string;
  featured_in_grid: boolean;
  grid_order: number;
  display_order: number;
  whatsapp_message: string | null;
  is_active: boolean;
}

const EMPTY_FORM = {
  title: "",
  short_title: "",
  slug: "",
  category: "Dog" as ServiceRow["category"],
  pet_type: "Dog & Cat",
  short_description: "",
  full_description: "",
  price: "₹499",
  duration: "45 Mins",
  image_url: "",
  featured_in_grid: false,
  grid_order: 99,
  display_order: 15,
  whatsapp_message: "",
  is_active: true,
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const loadServices = async () => {
    setLoading(true);
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("display_order", { ascending: true });
    if (error) {
      setFeedback({ type: "err", text: error.message });
    } else {
      setServices((data || []) as ServiceRow[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadServices();
  }, []);

  const toSlug = (val: string) =>
    val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const supabase = createSupabaseBrowserClient();
      const payload = {
        ...form,
        slug: form.slug.trim() || toSlug(form.title),
        short_title: form.short_title.trim() || form.title,
      };

      if (editingId) {
        const { error } = await supabase
          .from("services")
          .update(payload)
          .eq("id", editingId);
        if (error) throw error;
        await logAdminActivity({
          action: "UPDATE_SERVICE",
          entity_type: "services",
          entity_id: editingId,
          details: { title: payload.title, price: payload.price },
        });
        setFeedback({ type: "ok", text: "Service updated and synced live!" });
      } else {
        const { data: inserted, error } = await supabase
          .from("services")
          .insert(payload)
          .select("id")
          .single();
        if (error) throw error;
        await logAdminActivity({
          action: "CREATE_SERVICE",
          entity_type: "services",
          entity_id: inserted?.id,
          details: { title: payload.title },
        });
        setFeedback({ type: "ok", text: "New service added and published!" });
      }

      setEditingId(null);
      setForm(EMPTY_FORM);
      await loadServices();
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to save service.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (srv: ServiceRow) => {
    setEditingId(srv.id);
    setForm({
      title: srv.title,
      short_title: srv.short_title || "",
      slug: srv.slug,
      category: srv.category,
      pet_type: srv.pet_type || "Dog & Cat",
      short_description: srv.short_description,
      full_description: srv.full_description,
      price: srv.price,
      duration: srv.duration,
      image_url: srv.image_url,
      featured_in_grid: srv.featured_in_grid,
      grid_order: srv.grid_order,
      display_order: srv.display_order,
      whatsapp_message: srv.whatsapp_message || "",
      is_active: srv.is_active,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleActive = async (srv: ServiceRow) => {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase
      .from("services")
      .update({ is_active: !srv.is_active })
      .eq("id", srv.id);
    if (error) {
      setFeedback({ type: "err", text: error.message });
    } else {
      await loadServices();
    }
  };

  const handleDelete = async (srv: ServiceRow) => {
    if (!confirm(`Delete service "${srv.title}"? This cannot be undone.`)) {
      return;
    }
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("services").delete().eq("id", srv.id);
    if (error) {
      setFeedback({ type: "err", text: error.message });
    } else {
      await logAdminActivity({
        action: "DELETE_SERVICE",
        entity_type: "services",
        entity_id: srv.id,
        details: { title: srv.title },
      });
      setFeedback({ type: "ok", text: `Deleted "${srv.title}".` });
      await loadServices();
    }
  };

  const filtered = services.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminShell
      title="Services Manager"
      subtitle="Add, edit, price, reorder, and upload images for all grooming services"
    >
      <div className="space-y-6">
        {feedback && (
          <div
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold border ${
              feedback.type === "ok"
                ? "bg-[#E9F3E6] border-[#C6DFBF] text-[#1E4620]"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {feedback.type === "ok" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Add / Edit Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3 h-fit"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
                {editingId ? "Edit Service" : "Add New Service"}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_FORM);
                  }}
                  className="text-xs font-bold text-[#8B6914] underline cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                  Service Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Bath & Spa"
                  className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                  Slug
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="auto-generated"
                  className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as ServiceRow["category"],
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                >
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Spa">Spa</option>
                  <option value="Hygiene">Hygiene</option>
                  <option value="Doorstep">Doorstep</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                  Price *
                </label>
                <input
                  type="text"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="₹399"
                  className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                  Duration
                </label>
                <input
                  type="text"
                  value={form.duration}
                  onChange={(e) =>
                    setForm({ ...form, duration: e.target.value })
                  }
                  placeholder="45 Mins"
                  className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                  Pet Type
                </label>
                <input
                  type="text"
                  value={form.pet_type}
                  onChange={(e) =>
                    setForm({ ...form, pet_type: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  value={form.display_order}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      display_order: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                Short Description
              </label>
              <input
                type="text"
                value={form.short_description}
                onChange={(e) =>
                  setForm({ ...form, short_description: e.target.value })
                }
                placeholder="One-line summary"
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                Full Description
              </label>
              <textarea
                rows={3}
                value={form.full_description}
                onChange={(e) =>
                  setForm({ ...form, full_description: e.target.value })
                }
                placeholder="Detailed description..."
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                Service Image URL
              </label>
              <input
                type="url"
                value={form.image_url}
                onChange={(e) =>
                  setForm({ ...form, image_url: e.target.value })
                }
                placeholder="https://res.cloudinary.com/..."
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs mb-2"
              />
              <CloudinaryUploader
                folder="nancy-pet-grooming/services"
                currentUrl={form.image_url}
                label="Upload / Replace Service Image"
                onUploaded={(asset) =>
                  setForm((prev) => ({ ...prev, image_url: asset.secure_url }))
                }
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <label className="flex items-center gap-2 text-xs font-bold text-[#163018] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured_in_grid}
                  onChange={(e) =>
                    setForm({ ...form, featured_in_grid: e.target.checked })
                  }
                />
                Featured in 2×2 Grid
              </label>
              <label className="flex items-center gap-2 text-xs font-bold text-[#163018] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) =>
                    setForm({ ...form, is_active: e.target.checked })
                  }
                />
                Published (Active)
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full bg-[#1E4620] hover:bg-[#163618] disabled:opacity-60 text-white text-xs font-bold py-3 rounded-full flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {saving
                ? "Saving..."
                : editingId
                ? "Update Service"
                : "Create Service"}
            </button>
          </form>

          {/* Services List */}
          <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
                All Services ({filtered.length})
              </h2>
              <div className="relative w-full sm:w-56">
                <Search className="w-3.5 h-3.5 text-[#4A554A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter services..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-full bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                />
              </div>
            </div>

            {loading ? (
              <p className="text-xs text-[#4A554A] py-8 text-center">
                Loading services from Supabase...
              </p>
            ) : (
              <div className="space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
                {filtered.map((srv) => (
                  <div
                    key={srv.id}
                    className={`border rounded-2xl p-3 flex items-center justify-between gap-3 ${
                      srv.is_active
                        ? "bg-[#F9F6EE] border-[#E5DEC9]"
                        : "bg-gray-50 border-gray-200 opacity-70"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={srv.image_url || "/images/hero-bg.png"}
                        alt={srv.title}
                        className="w-14 h-12 rounded-xl object-cover shrink-0 border border-[#E5DEC9]"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p className="text-xs font-extrabold text-[#163018] truncate">
                            {srv.title}
                          </p>
                          <span className="text-[11px] font-extrabold text-[#8B6914]">
                            {srv.price}
                          </span>
                          <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded-full border border-[#E5DEC9]">
                            {srv.category}
                          </span>
                          {srv.featured_in_grid && (
                            <span className="text-[10px] font-bold bg-[#1E4620] text-white px-2 py-0.5 rounded-full">
                              2×2 Grid
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#4A554A] truncate">
                          {srv.short_description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => handleToggleActive(srv)}
                        title={srv.is_active ? "Hide" : "Publish"}
                        className="p-2 rounded-full bg-white border border-[#E5DEC9] text-[#1E4620] cursor-pointer"
                      >
                        {srv.is_active ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        onClick={() => handleEdit(srv)}
                        title="Edit"
                        className="p-2 rounded-full bg-white border border-[#E5DEC9] text-[#1E4620] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(srv)}
                        title="Delete"
                        className="p-2 rounded-full bg-white border border-[#E5DEC9] text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
