"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Copy,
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

const SECTION_TYPES = [
  "Hero Banner",
  "Image and Text",
  "Image Gallery",
  "Service Cards",
  "Pricing Cards",
  "Testimonials",
  "Before and After",
  "Feature Grid",
  "Statistics",
  "FAQ",
  "CTA Banner",
  "Video Section",
  "Custom Rich Text",
  "Contact Information",
] as const;

interface PageRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  is_published: boolean;
}

interface SectionRow {
  id: string;
  page_id: string;
  section_type: (typeof SECTION_TYPES)[number];
  title: string;
  content: Record<string, unknown>;
  display_order: number;
  is_published: boolean;
  is_draft: boolean;
}

export default function AdminPagesPage() {
  const [pages, setPages] = useState<PageRow[]>([]);
  const [selectedPageId, setSelectedPageId] = useState("");
  const [sections, setSections] = useState<SectionRow[]>([]);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [previewSection, setPreviewSection] = useState<SectionRow | null>(null);
  const [feedback, setFeedback] = useState("");

  // New section form
  const [secType, setSecType] =
    useState<(typeof SECTION_TYPES)[number]>("CTA Banner");
  const [secTitle, setSecTitle] = useState("");
  const [secHeading, setSecHeading] = useState("");
  const [secDesc, setSecDesc] = useState("");
  const [secBtnText, setSecBtnText] = useState("Enquire on WhatsApp");
  const [secBtnLink, setSecBtnLink] = useState("/contact");
  const [secImage, setSecImage] = useState("");
  const [secDraft, setSecDraft] = useState(false);

  const loadPagesAndSections = async () => {
    const supabase = createSupabaseBrowserClient();
    const { data: pgData } = await supabase
      .from("pages")
      .select("*")
      .order("title", { ascending: true });
    const list = (pgData || []) as PageRow[];
    setPages(list);

    const activeId = selectedPageId || list[0]?.id || "";
    if (activeId) {
      setSelectedPageId(activeId);
      const { data: secData } = await supabase
        .from("page_sections")
        .select("*")
        .eq("page_id", activeId)
        .order("display_order", { ascending: true });
      setSections((secData || []) as SectionRow[]);
    }
  };

  useEffect(() => {
    loadPagesAndSections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPageId]);

  const currentPage = pages.find((p) => p.id === selectedPageId);

  const handleUpdatePageMeta = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPage) return;
    const supabase = createSupabaseBrowserClient();
    await supabase
      .from("pages")
      .update({
        title: currentPage.title,
        subtitle: currentPage.subtitle,
        is_published: currentPage.is_published,
      })
      .eq("id", currentPage.id);
    setFeedback("Page metadata saved!");
    await logAdminActivity({
      action: "UPDATE_PAGE",
      entity_type: "pages",
      entity_id: currentPage.id,
      details: { slug: currentPage.slug },
    });
  };

  const handleAddSection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPageId || !secTitle.trim()) return;
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("page_sections").insert({
      page_id: selectedPageId,
      section_type: secType,
      title: secTitle.trim(),
      content: {
        heading: secHeading || secTitle,
        description: secDesc,
        buttonText: secBtnText,
        buttonLink: secBtnLink,
        imageUrl: secImage,
      },
      display_order: sections.length + 1,
      is_published: !secDraft,
      is_draft: secDraft,
    });
    if (!error) {
      setSecTitle("");
      setSecHeading("");
      setSecDesc("");
      setSecImage("");
      setFeedback(secDraft ? "Saved as Draft!" : "Section published live!");
      await loadPagesAndSections();
    }
  };

  const handleDuplicate = async (sec: SectionRow) => {
    const supabase = createSupabaseBrowserClient();
    await supabase.from("page_sections").insert({
      page_id: sec.page_id,
      section_type: sec.section_type,
      title: `${sec.title} (Copy)`,
      content: sec.content,
      display_order: sections.length + 1,
      is_published: false,
      is_draft: true,
    });
    setFeedback("Section duplicated as draft.");
    await loadPagesAndSections();
  };

  const handleTogglePublish = async (sec: SectionRow) => {
    const supabase = createSupabaseBrowserClient();
    const nextPub = !sec.is_published;
    await supabase
      .from("page_sections")
      .update({ is_published: nextPub, is_draft: !nextPub })
      .eq("id", sec.id);
    await loadPagesAndSections();
  };

  const handleDeleteSection = async (id: string) => {
    if (!confirm("Delete this section?")) return;
    const supabase = createSupabaseBrowserClient();
    await supabase.from("page_sections").delete().eq("id", id);
    await loadPagesAndSections();
  };

  const handleDrop = async (targetIdx: number) => {
    if (dragIdx === null || dragIdx === targetIdx) return;
    const reordered = [...sections];
    const [moved] = reordered.splice(dragIdx, 1);
    reordered.splice(targetIdx, 0, moved);
    setSections(reordered);
    setDragIdx(null);

    const supabase = createSupabaseBrowserClient();
    await Promise.all(
      reordered.map((s, idx) =>
        supabase
          .from("page_sections")
          .update({ display_order: idx + 1 })
          .eq("id", s.id)
      )
    );
    setFeedback("Section order updated!");
  };

  return (
    <AdminShell
      title="Pages & Dynamic Section Builder"
      subtitle="Edit page metadata and add, duplicate, reorder, draft, or publish dynamic sections"
    >
      <div className="space-y-5">
        {feedback && (
          <div className="flex items-center gap-2 bg-[#E9F3E6] border border-[#C6DFBF] text-[#1E4620] text-xs font-bold px-4 py-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4" />
            <span>{feedback}</span>
          </div>
        )}

        {/* Page Selector Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {pages.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPageId(p.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-bold cursor-pointer transition ${
                selectedPageId === p.id
                  ? "bg-[#1E4620] text-white"
                  : "bg-white border border-[#E5DEC9] text-[#163018]"
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        {currentPage && (
          <form
            onSubmit={handleUpdatePageMeta}
            className="bg-white border border-[#E5DEC9] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
          >
            <div>
              <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                Page Title
              </label>
              <input
                type="text"
                value={currentPage.title}
                onChange={(e) =>
                  setPages((prev) =>
                    prev.map((p) =>
                      p.id === currentPage.id
                        ? { ...p, title: e.target.value }
                        : p
                    )
                  )
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                Subtitle
              </label>
              <input
                type="text"
                value={currentPage.subtitle || ""}
                onChange={(e) =>
                  setPages((prev) =>
                    prev.map((p) =>
                      p.id === currentPage.id
                        ? { ...p, subtitle: e.target.value }
                        : p
                    )
                  )
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <button
              type="submit"
              className="bg-[#1E4620] text-white text-xs font-bold py-2.5 px-4 rounded-xl cursor-pointer"
            >
              Save Page Info
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Add Dynamic Section */}
          <form
            onSubmit={handleAddSection}
            className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3 h-fit"
          >
            <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
              Add Dynamic Section
            </h2>
            <div>
              <label className="block text-[11px] font-bold text-[#1E4620] mb-1">
                Section Type
              </label>
              <select
                value={secType}
                onChange={(e) =>
                  setSecType(e.target.value as (typeof SECTION_TYPES)[number])
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              >
                {SECTION_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              required
              placeholder="Internal Section Title *"
              value={secTitle}
              onChange={(e) => setSecTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <input
              type="text"
              placeholder="Public Heading"
              value={secHeading}
              onChange={(e) => setSecHeading(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <textarea
              rows={3}
              placeholder="Description / Paragraph / Rich Text..."
              value={secDesc}
              onChange={(e) => setSecDesc(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Button Text"
                value={secBtnText}
                onChange={(e) => setSecBtnText(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
              <input
                type="text"
                placeholder="Button Link"
                value={secBtnLink}
                onChange={(e) => setSecBtnLink(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <CloudinaryUploader
              folder="nancy-pet-grooming/sections"
              currentUrl={secImage}
              label="Upload Section Image"
              onUploaded={(asset) => setSecImage(asset.secure_url)}
            />
            <label className="flex items-center gap-2 text-xs font-bold text-[#163018]">
              <input
                type="checkbox"
                checked={secDraft}
                onChange={(e) => setSecDraft(e.target.checked)}
              />
              Save as Draft (hide until published)
            </label>
            <button
              type="submit"
              className="w-full bg-[#1E4620] text-white text-xs font-bold py-2.5 rounded-full flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {secDraft ? "Save Draft Section" : "Publish Section"}
            </button>
          </form>

          {/* Existing Sections List */}
          <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
            <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
              Custom Sections ({sections.length}) — Drag to Reorder
            </h2>
            {sections.length === 0 ? (
              <p className="text-xs text-[#4A554A] py-8 text-center">
                No custom sections added to this page yet. Add one on the left
                to render dynamically on the public page.
              </p>
            ) : (
              <div className="space-y-2.5">
                {sections.map((sec, idx) => (
                  <div
                    key={sec.id}
                    draggable
                    onDragStart={() => setDragIdx(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(idx)}
                    className="bg-[#F9F6EE] border border-[#E5DEC9] rounded-xl p-3 flex items-center justify-between gap-2 cursor-move"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <GripVertical className="w-4 h-4 text-[#8B6914] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#163018] truncate">
                          {sec.title}
                        </p>
                        <p className="text-[11px] text-[#4A554A]">
                          {sec.section_type} •{" "}
                          {sec.is_published ? "Published" : "Draft"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => setPreviewSection(sec)}
                        className="px-2.5 py-1 rounded-full bg-white border border-[#E5DEC9] text-[11px] font-bold text-[#1E4620] cursor-pointer"
                      >
                        Preview
                      </button>
                      <button
                        onClick={() => handleDuplicate(sec)}
                        title="Duplicate"
                        className="p-1.5 rounded-full bg-white border border-[#E5DEC9] text-[#1E4620] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleTogglePublish(sec)}
                        title={sec.is_published ? "Unpublish" : "Publish"}
                        className="p-1.5 rounded-full bg-white border border-[#E5DEC9] text-[#1E4620] cursor-pointer"
                      >
                        {sec.is_published ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDeleteSection(sec.id)}
                        className="p-1.5 rounded-full bg-white border border-[#E5DEC9] text-red-600 cursor-pointer"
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

        {/* Preview Modal */}
        {previewSection && (
          <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
            <div className="bg-[#F9F6EE] max-w-lg w-full rounded-3xl p-6 border border-[#E5DEC9] shadow-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-[#8B6914]">
                  Preview: {previewSection.section_type}
                </span>
                <button
                  onClick={() => setPreviewSection(null)}
                  className="text-xs font-bold text-[#1E4620] underline cursor-pointer"
                >
                  Close
                </button>
              </div>
              <h3 className="font-serif-heading text-2xl font-extrabold text-[#163018]">
                {String(previewSection.content.heading || previewSection.title)}
              </h3>
              {Boolean(previewSection.content.imageUrl) && (
                <img
                  src={String(previewSection.content.imageUrl)}
                  alt={previewSection.title}
                  className="w-full h-48 object-cover rounded-2xl"
                />
              )}
              <p className="text-sm text-[#3E4C3E]">
                {String(previewSection.content.description || "")}
              </p>
              {Boolean(previewSection.content.buttonText) && (
                <span className="inline-block bg-[#1E4620] text-white text-xs font-bold px-4 py-2 rounded-full">
                  {String(previewSection.content.buttonText)}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
