"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Crown, Sparkles, ArrowRight } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import WhatsAppCallButtons from "@/components/WhatsAppCallButtons";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function PackagesPage() {
  const { data } = useSiteData();
  const pkg = data.monthlyPackage;

  return (
    <div className="px-4 md:px-6 py-5 md:py-8">
      {/* Hero Banner: Full BG visible on mobile, side-by-side on desktop */}
      <RevealOnScroll variant="zoom-in">
        <div className="rounded-2xl md:rounded-3xl overflow-hidden border border-[#E5DCC7] shadow-md bg-[#FFF5DE]">
          {/* Mobile Full Banner Image (100% visible, no text overlapping pets) */}
          <div className="md:hidden w-full">
            <img
              src={data.banners.packageBgImage}
              alt="Nancy Pet Grooming Monthly Package"
              className="w-full h-auto object-contain block"
            />
          </div>

          {/* Desktop Background + Content / Mobile Content */}
          <div
            className="relative p-5 sm:p-6 md:p-10"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(255,245,222,0.95), rgba(255,245,222,0.75))`,
            }}
          >
            <div
              className="hidden md:block absolute inset-0 bg-cover bg-left-center opacity-100 pointer-events-none"
              style={{
                backgroundImage: `url('${data.banners.packageBgImage}')`,
              }}
            />
            <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-[#FFF5DE]/70 to-[#FFF5DE]/95 pointer-events-none" />

            <div className="relative z-10 md:ml-auto md:w-[56%] max-w-2xl">
              <div className="inline-flex items-center gap-1.5 bg-[#1E4620] text-[#D4AF37] text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full">
                <Crown className="w-3.5 h-3.5 fill-current" />
                {pkg.brandTitle}
              </div>
              <h1 className="font-serif-heading text-3xl md:text-5xl font-extrabold text-[#163018] mt-3">
                {pkg.price}{" "}
                <span className="text-lg md:text-2xl font-bold text-[#8B6914]">
                  {pkg.period}
                </span>
              </h1>
              <p className="text-base md:text-xl font-bold text-[#1E4620] mt-1">
                {pkg.tagline}
              </p>
              <p className="text-xs md:text-sm text-[#3E4C3E] mt-2 leading-relaxed">
                Four complete weekly grooming sessions every month — alternating
                between our full Spa Bath and our Best Hygiene Service so your
                pet stays spotless, healthy, and fresh all month long.
              </p>

              <WhatsAppCallButtons
                className="mt-5"
                whatsappMessage={`Hello Nancy Pet Grooming! I want to subscribe/enquire about the ${pkg.price} ${pkg.period} Monthly Complete Care Package.`}
                whatsappLabel="Enquire on WhatsApp"
                callLabel={`Call ${data.business.phone}`}
              />
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* 1st & 3rd Week + 2nd & 4th Week Breakdown */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* 1st & 3rd Week */}
        <RevealOnScroll variant="fade-right" delayMs={100}>
          <div className="bg-white border-2 border-[#D4AF37]/50 rounded-3xl p-5 md:p-7 shadow-sm h-full">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#8B6914] bg-[#F7F1E1] px-3 py-1 rounded-full">
                  {pkg.week1And3Title}
                </span>
                <h2 className="font-serif-heading text-2xl font-extrabold text-[#163018] mt-2">
                  {pkg.week1And3Subtitle}
                </h2>
              </div>
              <Sparkles className="w-7 h-7 text-[#D4AF37]" />
            </div>

            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {pkg.week1And3Items.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2 text-xs md:text-sm font-semibold text-[#2E3D2E] bg-[#F9F6EE] px-3 py-2 rounded-xl border border-[#EFE8D8]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1E4620] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </RevealOnScroll>

        {/* 2nd & 4th Week */}
        <RevealOnScroll variant="fade-left" delayMs={180}>
          <div className="bg-[#1E4620] text-white rounded-3xl p-5 md:p-7 shadow-sm flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#163018] bg-[#D4AF37] px-3 py-1 rounded-full">
                    {pkg.week2And4Title}
                  </span>
                  <h2 className="font-serif-heading text-2xl font-extrabold text-white mt-2">
                    {pkg.week2And4Subtitle}
                  </h2>
                </div>
                <Crown className="w-7 h-7 text-[#D4AF37]" />
              </div>

              <ul className="mt-4 space-y-2.5">
                {pkg.week2And4Items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2.5 text-xs md:text-sm font-semibold bg-white/10 px-3.5 py-2.5 rounded-xl border border-white/10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#DFD8C5]">
                  Ready for stress-free monthly care?
                </p>
                <p className="text-sm font-bold text-[#D4AF37]">
                  Available at Studio & Doorstep
                </p>
              </div>
              <Link
                href="/doorstep-services"
                className="inline-flex items-center gap-1 text-xs font-bold bg-white text-[#1E4620] px-4 py-2 rounded-full"
              >
                <span>Doorstep Info</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
