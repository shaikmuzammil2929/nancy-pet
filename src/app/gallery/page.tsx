"use client";

import React, { useState } from "react";
import { PlayCircle, X } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { GalleryItem } from "@/lib/siteData";
import PetImage from "@/components/PetImage";
import WhatsAppCallButtons from "@/components/WhatsAppCallButtons";

const GALLERY_CATEGORIES = [
  "All",
  "Dogs & Cats",
  "Before & After",
  "Haircut & Styling",
  "Grooming Centre",
  "Videos",
  "Customer Pets",
] as const;

export default function GalleryPage() {
  const { data } = useSiteData();
  const [activeCat, setActiveCat] =
    useState<(typeof GALLERY_CATEGORIES)[number]>("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const items = data.gallery.filter(
    (g) => activeCat === "All" || g.category === activeCat
  );

  return (
    <div className="px-4 md:px-6 py-5 md:py-8">
      <div className="bg-gradient-to-r from-[#1E4620] to-[#2B5D2E] text-white rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-sm">
        <h1 className="font-serif-heading text-2xl md:text-4xl font-extrabold">
          Pet Grooming Gallery
        </h1>
        <p className="text-xs md:text-sm text-[#E8E2D2] mt-1.5 max-w-2xl">
          Browse adorable dog & cat makeovers, before-and-after transformations,
          grooming studio photos, and customer pets.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {GALLERY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
              activeCat === cat
                ? "bg-[#1E4620] text-white shadow-xs"
                : "bg-white border border-[#E8E2D2] text-[#1E2B1E] hover:bg-[#EFE9D8]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setLightbox(item)}
            className="group bg-white border border-[#E8E2D2] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition text-left cursor-pointer"
          >
            <div className="relative aspect-[4/3] bg-[#EFE8D8] overflow-hidden">
              <PetImage
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <span className="absolute top-2.5 left-2.5 bg-[#1E4620]/90 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                {item.category}
              </span>
              {item.type === "video" && (
                <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                  <PlayCircle className="w-12 h-12 text-white drop-shadow-md" />
                </div>
              )}
            </div>
            <div className="p-3.5">
              <h2 className="font-serif-heading text-base font-bold text-[#163018]">
                {item.title}
              </h2>
              <p className="text-xs text-[#4A554A] mt-0.5">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#F9F6EE] w-full max-w-lg rounded-3xl overflow-hidden border border-[#E8E2D2] shadow-2xl">
            <div className="relative">
              {lightbox.beforeUrl && lightbox.afterUrl ? (
                <div className="grid grid-cols-2 gap-1 bg-black">
                  <div className="relative">
                    <PetImage
                      src={lightbox.beforeUrl}
                      alt="Before"
                      className="w-full h-64 object-cover"
                    />
                    <span className="absolute bottom-2 left-2 bg-black/75 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                      Before
                    </span>
                  </div>
                  <div className="relative">
                    <PetImage
                      src={lightbox.afterUrl}
                      alt="After"
                      className="w-full h-64 object-cover"
                    />
                    <span className="absolute bottom-2 left-2 bg-[#1E4620] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                      After
                    </span>
                  </div>
                </div>
              ) : (
                <PetImage
                  src={lightbox.url}
                  alt={lightbox.title}
                  className="w-full max-h-[60vh] object-cover"
                />
              )}
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white text-[#1E4620] shadow-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5">
              <h3 className="font-serif-heading text-xl font-extrabold text-[#163018]">
                {lightbox.title}
              </h3>
              <p className="text-xs text-[#4A554A] mt-1">{lightbox.caption}</p>
              <WhatsAppCallButtons
                compact
                className="mt-4"
                whatsappMessage={`Hello Nancy Pet Grooming! I saw "${lightbox.title}" in your gallery and would like to enquire for my pet.`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
