"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Crown,
  MapPin,
  PawPrint,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import WhatsAppCallButtons from "@/components/WhatsAppCallButtons";

export default function DoorstepServicesPage() {
  const { data } = useSiteData();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const doorstepServices = [
    "Dog Grooming at Home",
    "Cat Grooming at Home",
    "Spa Bath & Conditioning",
    "Haircut & Styling",
    "Nail Clipping & Filing",
    "Ear & Eye Cleaning",
    "Teeth Cleaning & Mouth Spray",
    "Paw Cream & Under-Paw Cleaning",
    "Sanitary Trim & Hygiene Care",
  ];

  return (
    <div className="px-4 md:px-6 py-5 md:py-8 space-y-6">
      {/* Grand Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#163618] via-[#1E4620] to-[#2B5D2E] text-white rounded-2xl md:rounded-3xl p-5 sm:p-7 md:p-10 shadow-xl border-2 border-[#D4AF37]/50">
        <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
          <PawPrint className="w-44 h-44 text-[#D4AF37]" />
        </div>
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full">
            <Crown className="w-3.5 h-3.5 fill-current" />
            <Truck className="w-3.5 h-3.5" />
            Royal Home Pet Spa
          </span>
          <h1 className="font-serif-heading text-2xl sm:text-3xl md:text-4xl font-extrabold mt-3 leading-tight">
            Doorstep Pet Grooming Services
          </h1>
          <p className="text-xs sm:text-sm text-[#E8E2D2] mt-2 max-w-2xl leading-relaxed">
            {data.doorstep.intro}
          </p>

          <WhatsAppCallButtons
            className="mt-5"
            whatsappMessage="Hello Nancy Pet Grooming! I would like to book Doorstep Pet Grooming at my home."
            whatsappLabel="Enquire Doorstep on WhatsApp"
            callLabel={`Call ${data.business.phone}`}
          />
        </div>
      </div>

      {/* Available Doorstep Services (Dog & Cat at Home) */}
      <section className="bg-white border border-[#E8E2D2] rounded-2xl md:rounded-3xl p-5 md:p-6">
        <h2 className="font-serif-heading text-xl md:text-2xl font-extrabold text-[#163018]">
          Dog & Cat Grooming Available at Home
        </h2>
        <p className="text-xs md:text-sm text-[#4A554A] mt-1">
          Our mobile groomers bring sanitized clippers, organic shampoos,
          towels, and low-noise dryers straight to your home.
        </p>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {doorstepServices.map((srv, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 bg-[#F9F6EE] border border-[#EFE8D8] px-3.5 py-2.5 rounded-xl text-xs md:text-sm font-semibold text-[#1E2B1E]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#1E4620] shrink-0" />
              <span>{srv}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section>
        <h2 className="font-serif-heading text-xl md:text-2xl font-extrabold text-[#163018] mb-3">
          Benefits of Doorstep Grooming
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
          {data.doorstep.benefits.map((b, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E8E2D2] rounded-2xl p-4 shadow-2xs"
            >
              <ShieldCheck className="w-5 h-5 text-[#D4AF37] mb-2" />
              <h3 className="text-sm font-bold text-[#163018]">{b.title}</h3>
              <p className="text-xs text-[#4A554A] mt-1 leading-relaxed">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works (Grooming Process) */}
      <section className="bg-[#FFFDF8] border border-[#E8E2D2] rounded-2xl md:rounded-3xl p-5 md:p-6">
        <h2 className="font-serif-heading text-xl md:text-2xl font-extrabold text-[#163018] mb-4">
          How Doorstep Grooming Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {data.doorstep.processSteps.map((st) => (
            <div
              key={st.step}
              className="bg-white border border-[#E8E2D2] rounded-2xl p-4"
            >
              <span className="text-lg font-extrabold text-[#D4AF37]">
                {st.step}
              </span>
              <h3 className="text-sm font-bold text-[#163018] mt-1">
                {st.title}
              </h3>
              <p className="text-xs text-[#4A554A] mt-1 leading-relaxed">
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage Areas & Charges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5">
          <h2 className="font-serif-heading text-lg md:text-xl font-extrabold text-[#163018] flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#1E4620]" />
            Service Coverage Areas
          </h2>
          <ul className="mt-3 space-y-2">
            {data.doorstep.coverageAreas.map((area, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2 text-xs md:text-sm text-[#2E3D2E] font-medium"
              >
                <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#F7F1E1] border border-[#E5DEC9] rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h2 className="font-serif-heading text-lg md:text-xl font-extrabold text-[#163018]">
              Charges & Monthly Packages
            </h2>
            <p className="text-xs md:text-sm text-[#2E3D2E] mt-2 leading-relaxed">
              {data.doorstep.chargesNote}
            </p>
          </div>
          <WhatsAppCallButtons
            className="mt-4"
            whatsappMessage="Hello Nancy Pet Grooming! Can you share doorstep grooming charges for my pet?"
          />
        </div>
      </div>

      {/* FAQs */}
      <section className="bg-white border border-[#E8E2D2] rounded-2xl md:rounded-3xl p-5 md:p-6">
        <h2 className="font-serif-heading text-xl md:text-2xl font-extrabold text-[#163018] mb-3">
          Frequently Asked Questions
        </h2>
        <div className="space-y-2.5">
          {data.doorstep.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="border border-[#E8E2D2] rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left text-xs md:text-sm font-bold text-[#163018] bg-[#F9F6EE] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 py-3 text-xs md:text-sm text-[#4A554A] bg-white leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
