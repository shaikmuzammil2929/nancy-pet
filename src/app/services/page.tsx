"use client";

import React, { useState } from "react";
import { Clock, Search, Sparkles } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import PetImage from "@/components/PetImage";
import WhatsAppCallButtons from "@/components/WhatsAppCallButtons";

const FILTERS = ["All", "Dog", "Cat", "Spa", "Hygiene", "Doorstep"] as const;

export default function ServicesPage() {
  const { data } = useSiteData();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = data.services.filter((s) => {
    const matchesCat = filter === "All" || s.category === filter;
    const matchesQuery =
      !query.trim() ||
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="px-4 md:px-6 py-5 md:py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1E4620] to-[#2B5D2E] text-white rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-sm">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">
          <Sparkles className="w-3.5 h-3.5" />
          Complete Care Menu
        </span>
        <h1 className="font-serif-heading text-2xl md:text-4xl font-extrabold mt-1">
          Our Pet Grooming Services
        </h1>
        <p className="text-xs md:text-sm text-[#E8E2D2] mt-1.5 max-w-2xl">
          Explore our full range of hygienic dog & cat grooming, spa baths,
          styling, oral & paw care, and doorstep home grooming services.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                filter === f
                  ? "bg-[#1E4620] text-white shadow-xs"
                  : "bg-white border border-[#E8E2D2] text-[#1E2B1E] hover:bg-[#EFE9D8]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#4A554A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services..."
            className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-[#E8E2D2] text-xs focus:outline-none focus:border-[#1E4620]"
          />
        </div>
      </div>

      {/* Services Grid */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((service) => (
          <article
            key={service.id}
            className="bg-white border border-[#E8E2D2] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
          >
            <div className="relative aspect-[16/10] bg-[#EFE8D8]">
              <PetImage
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2.5 left-2.5 bg-[#1E4620]/90 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                {service.category}
              </span>
              <span className="absolute top-2.5 right-2.5 bg-white/95 text-[#1E4620] text-xs font-extrabold px-2.5 py-0.5 rounded-full shadow-xs">
                {service.price}
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
                    {service.title}
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8B6914]">
                    <Clock className="w-3 h-3" />
                    {service.duration}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#1E4620] mt-0.5">
                  {service.description}
                </p>
                <p className="text-xs text-[#4A554A] mt-2 leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F0EAE0]">
                <WhatsAppCallButtons
                  compact
                  whatsappMessage={`Hello Nancy Pet Grooming! I would like to enquire about ${service.title} (${service.price}).`}
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-[#E8E2D2] mt-5">
          <p className="text-sm font-bold text-[#163018]">
            No services matched your search.
          </p>
          <button
            onClick={() => {
              setFilter("All");
              setQuery("");
            }}
            className="mt-2 text-xs font-bold text-[#1E4620] underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
