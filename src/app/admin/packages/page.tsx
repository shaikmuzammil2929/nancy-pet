"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Edit3, Plus, Trash2, AlertCircle } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import CloudinaryUploader from "@/components/admin/CloudinaryUploader";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { logAdminActivity } from "@/lib/supabase/activityLog";

interface PackageRow {
  id: string;
  slug: string;
  brand_title: string;
  title: string;
  price: string;
  period: string;
  tagline: string;
  description: string;
  sessions_count: number;
  image_url: string | null;
  cta_text: string;
  is_available: boolean;
  display_order: number;
}

interface FeatureRow {
  id: string;
  package_id: string;
  group_title: string;
  group_subtitle: string;
  feature_text: string;
  display_order: number;
}

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<PackageRow[]>([]);
  const [features, setFeatures] = useState<FeatureRow[]>([]);
  const [selectedPkgId, setSelectedPkgId] = useState<string>("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    brand_title: "NANCY PET GROOMING",
    title: "",
    slug: "",
    price: "₹2,999",
    period: "/ Month",
    tagline: "Complete care. Every month.",
    description: "",
    sessions_count: 4,
    image_url: "/images/package-grand-bg.png",
    cta_text: "Enquire on WhatsApp",
    is_available: true,
  });

  const [newFeatGroup, setNewFeatGroup] = useState("1st & 3rd Week");
  const [newFeatSub, setNewFeatSub] = useState("Spa Bath");
  const [newFeatText, setNewFeatText] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const loadData = async () => {
    const supabase = createSupabaseBrowserClient();
    const { data: pkgs } = await supabase
      .from("packages")
      .select("*")
      .order("display_order", { ascending: true });
    const list = (pkgs || []) as PackageRow[];
    setPackages(list);

    const activeId = selectedPkgId || list[0]?.id || "";
    if (activeId) {
      setSelectedPkgId(activeId);
      const { data: feats } = await supabase
        .from("package_features")
        .select("*")
        .eq("package_id", activeId)
        .order("display_order", { ascending: true });
      setFeatures((feats || []) as FeatureRow[]);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPkgId]);

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const supabase = createSupabaseBrowserClient();
    const payload = {
      ...form,
      slug:
        form.slug.trim() ||
        form.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
    };

    if (editingId) {
      const { error } = await supabase
        .from("packages")
        .update(payload)
        .eq("id", editingId);
      if (error) {
        setFeedback({ type: "err", text: error.message });
        return;
      }
      await logAdminActivity({
        action: "UPDATE_PACKAGE",
        entity_type: "packages",
        entity_id: editingId,
        details: { title: payload.title, price: payload.price },
      });
      setFeedback({ type: "ok", text: "Package updated!" });
      setEditingId(null);
    } else {
      const { error } = await supabase.from("packages").insert(payload);
      if (error) {
        setFeedback({ type: "err", text: error.message });
        return;
      }
      setFeedback({ type: "ok", text: "New package created!" });
    }
    setForm({
      brand_title: "NANCY PET GROOMING",
      title: "",
      slug: "",
      price: "₹2,999",
      period: "/ Month",
      tagline: "Complete care. Every month.",
      description: "",
      sessions_count: 4,
      image_url: "/images/package-grand-bg.png",
      cta_text: "Enquire on WhatsApp",
      is_available: true,
    });
    await loadData();
  };

  const handleAddFeature = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPkgId || !newFeatText.trim()) return;
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("package_features").insert({
      package_id: selectedPkgId,
      group_title: newFeatGroup,
      group_subtitle: newFeatSub,
      feature_text: newFeatText.trim(),
      display_order: features.length + 1,
    });
    if (error) {
      setFeedback({ type: "err", text: error.message });
    } else {
      setNewFeatText("");
      await loadData();
    }
  };

  const handleDeleteFeature = async (id: string) => {
    const supabase = createSupabaseBrowserClient();
    await supabase.from("package_features").delete().eq("id", id);
    await loadData();
  };

  const handleDeletePackage = async (id: string) => {
    if (!confirm("Delete this package and all its features?")) return;
    const supabase = createSupabaseBrowserClient();
    await supabase.from("packages").delete().eq("id", id);
    if (selectedPkgId === id) setSelectedPkgId("");
    await loadData();
  };

  return (
    <AdminShell
      title="Monthly Packages Manager"
      subtitle="Edit ₹2,999/Month package, weekly schedules, features, or add new packages"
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
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <AlertCircle className="w-4 h-4" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Package Form */}
          <form
            onSubmit={handleSavePackage}
            className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3 h-fit"
          >
            <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
              {editingId ? "Edit Package" : "Add / Update Package"}
            </h2>
            <input
              type="text"
              required
              placeholder="Package Title (e.g. Monthly Complete Care Package)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                required
                placeholder="Price (₹2,999)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
              <input
                type="text"
                placeholder="/ Month"
                value={form.period}
                onChange={(e) => setForm({ ...form, period: e.target.value })}
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
              <input
                type="number"
                placeholder="Sessions"
                value={form.sessions_count}
                onChange={(e) =>
                  setForm({
                    ...form,
                    sessions_count: Number(e.target.value) || 4,
                  })
                }
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <input
              type="text"
              placeholder="Tagline (e.g. Complete care. Every month.)"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <textarea
              rows={3}
              placeholder="Package description..."
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <CloudinaryUploader
              folder="nancy-pet-grooming/packages"
              currentUrl={form.image_url}
              label="Upload Package Banner"
              onUploaded={(asset) =>
                setForm((prev) => ({ ...prev, image_url: asset.secure_url }))
              }
            />
            <label className="flex items-center gap-2 text-xs font-bold text-[#163018]">
              <input
                type="checkbox"
                checked={form.is_available}
                onChange={(e) =>
                  setForm({ ...form, is_available: e.target.checked })
                }
              />
              Available on Public Website
            </label>
            <button
              type="submit"
              className="w-full bg-[#1E4620] text-white text-xs font-bold py-2.5 rounded-full cursor-pointer"
            >
              {editingId ? "Update Package" : "Create Package"}
            </button>
          </form>

          {/* Packages List & Features */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
              <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
                Packages ({packages.length})
              </h2>
              {packages.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setSelectedPkgId(p.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between gap-3 ${
                    selectedPkgId === p.id
                      ? "bg-[#F9F6EE] border-[#1E4620]"
                      : "bg-white border-[#E5DEC9]"
                  }`}
                >
                  <div>
                    <p className="text-sm font-extrabold text-[#163018]">
                      {p.title}{" "}
                      <span className="text-[#8B6914]">
                        {p.price} {p.period}
                      </span>
                    </p>
                    <p className="text-xs text-[#4A554A]">{p.tagline}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingId(p.id);
                        setForm({
                          brand_title: p.brand_title,
                          title: p.title,
                          slug: p.slug,
                          price: p.price,
                          period: p.period,
                          tagline: p.tagline,
                          description: p.description,
                          sessions_count: p.sessions_count,
                          image_url: p.image_url || "",
                          cta_text: p.cta_text,
                          is_available: p.is_available,
                        });
                      }}
                      className="p-2 rounded-full bg-white border border-[#E5DEC9] text-[#1E4620]"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeletePackage(p.id);
                      }}
                      className="p-2 rounded-full bg-white border border-[#E5DEC9] text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {selectedPkgId && (
              <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
                <h3 className="font-serif-heading text-lg font-extrabold text-[#163018]">
                  Weekly Schedule Features ({features.length})
                </h3>
                <form
                  onSubmit={handleAddFeature}
                  className="grid grid-cols-1 sm:grid-cols-4 gap-2"
                >
                  <input
                    type="text"
                    value={newFeatGroup}
                    onChange={(e) => setNewFeatGroup(e.target.value)}
                    placeholder="1st & 3rd Week"
                    className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                  />
                  <input
                    type="text"
                    value={newFeatSub}
                    onChange={(e) => setNewFeatSub(e.target.value)}
                    placeholder="Spa Bath"
                    className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                  />
                  <input
                    type="text"
                    required
                    value={newFeatText}
                    onChange={(e) => setNewFeatText(e.target.value)}
                    placeholder="Feature name..."
                    className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
                  />
                  <button
                    type="submit"
                    className="bg-[#1E4620] text-white text-xs font-bold rounded-xl px-3 py-2 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto">
                  {features.map((f) => (
                    <div
                      key={f.id}
                      className="flex items-center justify-between gap-2 bg-[#F9F6EE] border border-[#E5DEC9] px-3 py-2 rounded-xl text-xs"
                    >
                      <div>
                        <span className="font-bold text-[#8B6914] text-[10px] block">
                          {f.group_title} • {f.group_subtitle}
                        </span>
                        <span className="font-semibold text-[#163018]">
                          {f.feature_text}
                        </span>
                      </div>
                      <button
                        onClick={() => handleDeleteFeature(f.id)}
                        className="text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
