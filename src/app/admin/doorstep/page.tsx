"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Plus, Trash2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminDoorstepPage() {
  const [intro, setIntro] = useState("");
  const [chargesNote, setChargesNote] = useState("");
  const [areas, setAreas] = useState<Array<{ id: string; area_name: string }>>(
    []
  );
  const [faqs, setFaqs] = useState<
    Array<{ id: string; question: string; answer: string }>
  >([]);
  const [services, setServices] = useState<Array<{ id: string; title: string }>>(
    []
  );
  const [newArea, setNewArea] = useState("");
  const [newService, setNewService] = useState("");
  const [newFaqQ, setNewFaqQ] = useState("");
  const [newFaqA, setNewFaqA] = useState("");
  const [savedMsg, setSavedMsg] = useState("");

  const loadAll = async () => {
    const supabase = createSupabaseBrowserClient();
    const [setRes, areaRes, faqRes, srvRes] = await Promise.all([
      supabase
        .from("site_settings")
        .select("value")
        .eq("key", "doorstep")
        .maybeSingle(),
      supabase
        .from("coverage_areas")
        .select("id, area_name")
        .order("display_order"),
      supabase
        .from("faqs")
        .select("id, question, answer")
        .eq("page_slug", "doorstep-services")
        .order("display_order"),
      supabase
        .from("doorstep_services")
        .select("id, title")
        .order("display_order"),
    ]);

    if (setRes.data?.value) {
      setIntro(String(setRes.data.value.intro || ""));
      setChargesNote(String(setRes.data.value.chargesNote || ""));
    }
    setAreas(areaRes.data || []);
    setFaqs(faqRes.data || []);
    setServices(srvRes.data || []);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const saveIntro = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    await supabase
      .from("site_settings")
      .upsert(
        { key: "doorstep", value: { intro, chargesNote } },
        { onConflict: "key" }
      );
    setSavedMsg("Doorstep intro & charges saved!");
  };

  const addArea = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArea.trim()) return;
    const supabase = createSupabaseBrowserClient();
    await supabase
      .from("coverage_areas")
      .insert({ area_name: newArea.trim(), display_order: areas.length + 1 });
    setNewArea("");
    await loadAll();
  };

  const addService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newService.trim()) return;
    const supabase = createSupabaseBrowserClient();
    await supabase.from("doorstep_services").insert({
      title: newService.trim(),
      display_order: services.length + 1,
    });
    setNewService("");
    await loadAll();
  };

  const addFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQ.trim() || !newFaqA.trim()) return;
    const supabase = createSupabaseBrowserClient();
    await supabase.from("faqs").insert({
      page_slug: "doorstep-services",
      question: newFaqQ.trim(),
      answer: newFaqA.trim(),
      display_order: faqs.length + 1,
    });
    setNewFaqQ("");
    setNewFaqA("");
    await loadAll();
  };

  const removeRow = async (table: string, id: string) => {
    const supabase = createSupabaseBrowserClient();
    await supabase.from(table).delete().eq("id", id);
    await loadAll();
  };

  return (
    <AdminShell
      title="Doorstep Services Manager"
      subtitle="Manage home grooming intro, available services, coverage areas, charges & FAQs"
    >
      <div className="space-y-5">
        {savedMsg && (
          <div className="flex items-center gap-2 bg-[#E9F3E6] border border-[#C6DFBF] text-[#1E4620] text-xs font-bold px-4 py-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4" />
            <span>{savedMsg}</span>
          </div>
        )}

        <form
          onSubmit={saveIntro}
          className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3"
        >
          <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
            Doorstep Intro & Charges
          </h2>
          <textarea
            rows={2}
            value={intro}
            onChange={(e) => setIntro(e.target.value)}
            placeholder="Doorstep introduction..."
            className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
          />
          <textarea
            rows={2}
            value={chargesNote}
            onChange={(e) => setChargesNote(e.target.value)}
            placeholder="Charges & package note..."
            className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
          />
          <button
            type="submit"
            className="bg-[#1E4620] text-white text-xs font-bold px-5 py-2.5 rounded-full cursor-pointer"
          >
            Save Intro & Charges
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Doorstep Services */}
          <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
            <h3 className="font-serif-heading text-base font-extrabold text-[#163018]">
              Available At-Home Services
            </h3>
            <form onSubmit={addService} className="flex gap-2">
              <input
                type="text"
                value={newService}
                onChange={(e) => setNewService(e.target.value)}
                placeholder="e.g. Dog Grooming at Home"
                className="flex-1 px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
              <button
                type="submit"
                className="bg-[#1E4620] text-white text-xs font-bold px-3 py-2 rounded-xl cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
            <div className="space-y-1.5">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between bg-[#F9F6EE] px-3 py-2 rounded-xl text-xs font-semibold"
                >
                  <span>{s.title}</span>
                  <button
                    onClick={() => removeRow("doorstep_services", s.id)}
                    className="text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Coverage Areas */}
          <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
            <h3 className="font-serif-heading text-base font-extrabold text-[#163018]">
              Service Coverage Areas
            </h3>
            <form onSubmit={addArea} className="flex gap-2">
              <input
                type="text"
                value={newArea}
                onChange={(e) => setNewArea(e.target.value)}
                placeholder="e.g. Jubilee Hills"
                className="flex-1 px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
              <button
                type="submit"
                className="bg-[#1E4620] text-white text-xs font-bold px-3 py-2 rounded-xl cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
            <div className="space-y-1.5">
              {areas.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between bg-[#F9F6EE] px-3 py-2 rounded-xl text-xs font-semibold"
                >
                  <span>{a.area_name}</span>
                  <button
                    onClick={() => removeRow("coverage_areas", a.id)}
                    className="text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
          <h3 className="font-serif-heading text-lg font-extrabold text-[#163018]">
            Doorstep FAQs ({faqs.length})
          </h3>
          <form onSubmit={addFaq} className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <input
              type="text"
              value={newFaqQ}
              onChange={(e) => setNewFaqQ(e.target.value)}
              placeholder="Question"
              className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <input
              type="text"
              value={newFaqA}
              onChange={(e) => setNewFaqA(e.target.value)}
              placeholder="Answer"
              className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <button
              type="submit"
              className="bg-[#1E4620] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
            >
              Add FAQ
            </button>
          </form>
          <div className="space-y-2">
            {faqs.map((f) => (
              <div
                key={f.id}
                className="flex items-start justify-between gap-3 bg-[#F9F6EE] p-3 rounded-xl text-xs"
              >
                <div>
                  <p className="font-bold text-[#163018]">{f.question}</p>
                  <p className="text-[#4A554A] mt-0.5">{f.answer}</p>
                </div>
                <button
                  onClick={() => removeRow("faqs", f.id)}
                  className="text-red-600 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
