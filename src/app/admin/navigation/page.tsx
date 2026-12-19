"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Plus, Trash2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import CloudinaryUploader from "@/components/admin/CloudinaryUploader";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

interface NavRow {
  id: string;
  label: string;
  href: string;
  location: "header" | "mobile_bottom" | "drawer";
  display_order: number;
  is_active: boolean;
}

export default function AdminNavigationPage() {
  const [navItems, setNavItems] = useState<NavRow[]>([]);
  const [label, setLabel] = useState("");
  const [href, setHref] = useState("/");
  const [location, setLocation] = useState<NavRow["location"]>("header");
  const [footerId, setFooterId] = useState("");
  const [footerDesc, setFooterDesc] = useState("");
  const [footerLogo, setFooterLogo] = useState("/images/logo.png");
  const [copyright, setCopyright] = useState("");
  const [savedMsg, setSavedMsg] = useState("");

  const load = async () => {
    const supabase = createSupabaseBrowserClient();
    const [{ data: nav }, { data: foot }] = await Promise.all([
      supabase
        .from("navigation_items")
        .select("*")
        .order("display_order", { ascending: true }),
      supabase.from("footer_settings").select("*").limit(1).maybeSingle(),
    ]);
    setNavItems((nav || []) as NavRow[]);
    if (foot) {
      setFooterId(foot.id);
      setFooterDesc(foot.description || "");
      setFooterLogo(foot.logo_url || "/images/logo.png");
      setCopyright(foot.copyright_text || "");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addNav = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim() || !href.trim()) return;
    const supabase = createSupabaseBrowserClient();
    await supabase.from("navigation_items").insert({
      label: label.trim(),
      href: href.trim(),
      location,
      display_order: navItems.length + 1,
      is_active: true,
    });
    setLabel("");
    setHref("/");
    await load();
  };

  const deleteNav = async (id: string) => {
    const supabase = createSupabaseBrowserClient();
    await supabase.from("navigation_items").delete().eq("id", id);
    await load();
  };

  const saveFooter = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    if (footerId) {
      await supabase
        .from("footer_settings")
        .update({
          description: footerDesc,
          logo_url: footerLogo,
          copyright_text: copyright,
        })
        .eq("id", footerId);
    }
    setSavedMsg("Footer settings updated!");
    setTimeout(() => setSavedMsg(""), 2500);
  };

  return (
    <AdminShell
      title="Navigation & Footer CMS"
      subtitle="Manage header/mobile navigation links, logos, and footer copyright"
    >
      <div className="space-y-5">
        {savedMsg && (
          <div className="flex items-center gap-2 bg-[#E9F3E6] border border-[#C6DFBF] text-[#1E4620] text-xs font-bold px-4 py-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4" />
            <span>{savedMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Nav Links */}
          <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
            <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
              Navigation Links
            </h2>
            <form onSubmit={addNav} className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input
                type="text"
                required
                placeholder="Label"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
              <input
                type="text"
                required
                placeholder="/path"
                value={href}
                onChange={(e) => setHref(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
              <select
                value={location}
                onChange={(e) =>
                  setLocation(e.target.value as NavRow["location"])
                }
                className="px-2 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              >
                <option value="header">Header</option>
                <option value="mobile_bottom">Mobile Bottom</option>
              </select>
              <button
                type="submit"
                className="bg-[#1E4620] text-white text-xs font-bold rounded-xl px-3 py-2 flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </form>

            <div className="space-y-2 max-h-80 overflow-y-auto">
              {navItems.map((n) => (
                <div
                  key={n.id}
                  className="flex items-center justify-between bg-[#F9F6EE] border border-[#E5DEC9] px-3 py-2 rounded-xl text-xs"
                >
                  <span>
                    <strong className="text-[#163018]">{n.label}</strong>{" "}
                    <span className="text-[#4A554A]">({n.href})</span>{" "}
                    <span className="text-[10px] bg-white px-2 py-0.5 rounded-full border border-[#E5DEC9]">
                      {n.location}
                    </span>
                  </span>
                  <button
                    onClick={() => deleteNav(n.id)}
                    className="text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Settings */}
          <form
            onSubmit={saveFooter}
            className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3 h-fit"
          >
            <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
              Footer Settings
            </h2>
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Footer Description
              </label>
              <textarea
                rows={3}
                value={footerDesc}
                onChange={(e) => setFooterDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Copyright Text
              </label>
              <input
                type="text"
                value={copyright}
                onChange={(e) => setCopyright(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <CloudinaryUploader
              folder="nancy-pet-grooming/branding"
              currentUrl={footerLogo}
              label="Upload Footer Logo"
              onUploaded={(asset) => setFooterLogo(asset.secure_url)}
            />
            <button
              type="submit"
              className="bg-[#1E4620] text-white text-xs font-bold px-5 py-2.5 rounded-full cursor-pointer"
            >
              Save Footer Settings
            </button>
          </form>
        </div>
      </div>
    </AdminShell>
  );
}
