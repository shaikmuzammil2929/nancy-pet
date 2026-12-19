"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { DEFAULT_SITE_DATA } from "@/lib/siteData";

export default function AdminContactPage() {
  const [form, setForm] = useState(DEFAULT_SITE_DATA.business);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    supabase
      .from("site_settings")
      .select("value")
      .eq("key", "business")
      .maybeSingle()
      .then(({ data }) => {
        if (data?.value) {
          setForm((prev) => ({ ...prev, ...data.value }));
        }
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    await supabase
      .from("site_settings")
      .upsert({ key: "business", value: form }, { onConflict: "key" });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AdminShell
      title="Contact & Social Settings"
      subtitle="Update phone, WhatsApp, address, working hours, Google Maps, and social URLs"
    >
      <form
        onSubmit={handleSave}
        className="bg-white border border-[#E5DEC9] rounded-2xl p-5 md:p-6 space-y-4 max-w-3xl"
      >
        {saved && (
          <div className="flex items-center gap-2 bg-[#E9F3E6] border border-[#C6DFBF] text-[#1E4620] text-xs font-bold px-4 py-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4" />
            <span>Contact details saved and synced live!</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              Business Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              Phone Number
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              WhatsApp Number (with country code)
            </label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) =>
                setForm({ ...form, whatsappNumber: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#1E4620] mb-1">
            Business Address
          </label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              Working Hours
            </label>
            <input
              type="text"
              value={form.workingHours}
              onChange={(e) =>
                setForm({ ...form, workingHours: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              Google Maps Embed URL
            </label>
            <input
              type="url"
              value={form.mapEmbedUrl}
              onChange={(e) =>
                setForm({ ...form, mapEmbedUrl: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              Instagram URL
            </label>
            <input
              type="url"
              value={form.instagramUrl}
              onChange={(e) =>
                setForm({ ...form, instagramUrl: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              Facebook URL
            </label>
            <input
              type="url"
              value={form.facebookUrl}
              onChange={(e) =>
                setForm({ ...form, facebookUrl: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              YouTube URL
            </label>
            <input
              type="url"
              value={form.youtubeUrl}
              onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-[#1E4620] hover:bg-[#163618] text-white text-xs font-bold px-6 py-3 rounded-full cursor-pointer"
        >
          Save Contact Details
        </button>
      </form>
    </AdminShell>
  );
}
