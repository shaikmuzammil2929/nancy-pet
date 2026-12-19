"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import CloudinaryUploader from "@/components/admin/CloudinaryUploader";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { DEFAULT_SITE_DATA } from "@/lib/siteData";

export default function AdminSettingsPage() {
  const [banners, setBanners] = useState(DEFAULT_SITE_DATA.banners);
  const [about, setAbout] = useState(DEFAULT_SITE_DATA.about);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    supabase
      .from("site_settings")
      .select("key, value")
      .in("key", ["banners", "about"])
      .then(({ data }) => {
        (data || []).forEach((row) => {
          if (row.key === "banners") {
            setBanners((prev) => ({ ...prev, ...row.value }));
          }
          if (row.key === "about") {
            setAbout((prev) => ({ ...prev, ...row.value }));
          }
        });
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    await Promise.all([
      supabase
        .from("site_settings")
        .upsert({ key: "banners", value: banners }, { onConflict: "key" }),
      supabase
        .from("site_settings")
        .upsert({ key: "about", value: about }, { onConflict: "key" }),
    ]);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AdminShell
      title="Banners & About Us Settings"
      subtitle="Edit Hero, Package, Doorstep banners and all About Us content"
    >
      <form onSubmit={handleSave} className="space-y-5 max-w-4xl">
        {saved && (
          <div className="flex items-center gap-2 bg-[#E9F3E6] border border-[#C6DFBF] text-[#1E4620] text-xs font-bold px-4 py-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4" />
            <span>Banners & About Us saved and synced live!</span>
          </div>
        )}

        <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
          <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
            Promotional Banners
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Hero Eyebrow"
              value={banners.heroEyebrow}
              onChange={(e) =>
                setBanners({ ...banners, heroEyebrow: e.target.value })
              }
              className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <input
              type="text"
              placeholder="Hero Subtitle"
              value={banners.heroSubtitle}
              onChange={(e) =>
                setBanners({ ...banners, heroSubtitle: e.target.value })
              }
              className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
          <CloudinaryUploader
            folder="nancy-pet-grooming/banners"
            currentUrl={banners.heroImage}
            label="Replace Hero Background Image"
            onUploaded={(asset) =>
              setBanners({ ...banners, heroImage: asset.secure_url })
            }
          />
          <CloudinaryUploader
            folder="nancy-pet-grooming/banners"
            currentUrl={banners.packageBgImage}
            label="Replace Package Banner Image"
            onUploaded={(asset) =>
              setBanners({ ...banners, packageBgImage: asset.secure_url })
            }
          />
        </div>

        <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
          <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
            About Us Content
          </h2>
          <textarea
            rows={3}
            placeholder="Main Introduction"
            value={about.intro}
            onChange={(e) => setAbout({ ...about, intro: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea
              rows={3}
              placeholder="Vision"
              value={about.vision}
              onChange={(e) => setAbout({ ...about, vision: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <textarea
              rows={3}
              placeholder="Mission"
              value={about.mission}
              onChange={(e) => setAbout({ ...about, mission: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <textarea
              rows={3}
              placeholder="Grooming Expertise"
              value={about.expertise}
              onChange={(e) =>
                setAbout({ ...about, expertise: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <textarea
              rows={3}
              placeholder="Grooming Team Info"
              value={about.teamInfo}
              onChange={(e) =>
                setAbout({ ...about, teamInfo: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <textarea
              rows={3}
              placeholder="Hygiene Standards"
              value={about.hygieneStandards}
              onChange={(e) =>
                setAbout({ ...about, hygieneStandards: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <textarea
              rows={3}
              placeholder="Quality Products & Equipment"
              value={about.productsAndEquipment}
              onChange={(e) =>
                setAbout({ ...about, productsAndEquipment: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
          <CloudinaryUploader
            folder="nancy-pet-grooming/about"
            currentUrl={about.image}
            label="Replace About Us Image"
            onUploaded={(asset) =>
              setAbout({ ...about, image: asset.secure_url })
            }
          />
        </div>

        <button
          type="submit"
          className="bg-[#1E4620] hover:bg-[#163618] text-white text-xs font-bold px-6 py-3 rounded-full cursor-pointer"
        >
          Save All Settings
        </button>
      </form>
    </AdminShell>
  );
}
