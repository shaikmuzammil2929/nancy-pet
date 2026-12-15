"use client";

import React from "react";
import {
  Award,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import PetImage from "@/components/PetImage";
import WhatsAppCallButtons from "@/components/WhatsAppCallButtons";

export default function AboutPage() {
  const { data } = useSiteData();
  const { about } = data;
  const centrePhotos = data.gallery.filter(
    (g) => g.category === "Grooming Centre" || g.category === "Dogs & Cats"
  );

  return (
    <div className="px-4 md:px-6 py-5 md:py-8 space-y-6">
      {/* Intro Hero */}
      <section className="bg-white border border-[#E8E2D2] rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5">
          <PetImage
            src={about.image}
            alt="Nancy Pet Grooming Team"
            className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-sm"
          />
        </div>
        <div className="md:col-span-7">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#8B6914]">
            About Nancy Pet Grooming
          </span>
          <h1 className="font-serif-heading text-2xl md:text-4xl font-extrabold text-[#163018] mt-1">
            Loving Care. Salon Hygiene. Happy Pets.
          </h1>
          <p className="text-xs md:text-sm text-[#3E4C3E] mt-3 leading-relaxed">
            {about.intro}
          </p>
          <WhatsAppCallButtons
            className="mt-5"
            whatsappMessage="Hello Nancy Pet Grooming! I'd love to know more about your grooming studio and services."
          />
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#1E4620] text-white rounded-2xl p-5 md:p-6">
          <h2 className="font-serif-heading text-xl font-bold text-[#D4AF37]">
            Our Vision
          </h2>
          <p className="text-xs md:text-sm text-[#E8E2D2] mt-2 leading-relaxed">
            {about.vision}
          </p>
        </div>
        <div className="bg-[#F7F1E1] border border-[#E5DEC9] rounded-2xl p-5 md:p-6">
          <h2 className="font-serif-heading text-xl font-bold text-[#163018]">
            Our Mission
          </h2>
          <p className="text-xs md:text-sm text-[#2E3D2E] mt-2 leading-relaxed">
            {about.mission}
          </p>
        </div>
      </section>

      {/* Expertise, Team, Hygiene, Products */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5">
          <Award className="w-5 h-5 text-[#D4AF37] mb-2" />
          <h3 className="font-serif-heading text-lg font-bold text-[#163018]">
            Professional Grooming Expertise
          </h3>
          <p className="text-xs md:text-sm text-[#4A554A] mt-1.5 leading-relaxed">
            {about.expertise}
          </p>
        </div>

        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5">
          <Users className="w-5 h-5 text-[#1E4620] mb-2" />
          <h3 className="font-serif-heading text-lg font-bold text-[#163018]">
            Dedicated Grooming Team
          </h3>
          <p className="text-xs md:text-sm text-[#4A554A] mt-1.5 leading-relaxed">
            {about.teamInfo}
          </p>
        </div>

        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5">
          <ShieldCheck className="w-5 h-5 text-[#1E4620] mb-2" />
          <h3 className="font-serif-heading text-lg font-bold text-[#163018]">
            Pet Care & Hygiene Standards
          </h3>
          <p className="text-xs md:text-sm text-[#4A554A] mt-1.5 leading-relaxed">
            {about.hygieneStandards}
          </p>
        </div>

        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5">
          <Sparkles className="w-5 h-5 text-[#D4AF37] mb-2" />
          <h3 className="font-serif-heading text-lg font-bold text-[#163018]">
            Quality Products & Equipment
          </h3>
          <p className="text-xs md:text-sm text-[#4A554A] mt-1.5 leading-relaxed">
            {about.productsAndEquipment}
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white border border-[#E8E2D2] rounded-2xl md:rounded-3xl p-5 md:p-6">
        <h2 className="font-serif-heading text-xl md:text-2xl font-extrabold text-[#163018] flex items-center gap-2">
          <HeartHandshake className="w-6 h-6 text-[#D4AF37]" />
          Why Choose Nancy Pet Grooming?
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {about.whyChooseUs.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#F9F6EE] border border-[#EFE8D8] rounded-xl p-4"
            >
              <h3 className="text-sm font-bold text-[#163018]">{item.title}</h3>
              <p className="text-xs text-[#4A554A] mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Grooming Centre Photographs */}
      {centrePhotos.length > 0 && (
        <section>
          <h2 className="font-serif-heading text-xl md:text-2xl font-extrabold text-[#163018] mb-3">
            Our Grooming Centre & Happy Pets
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {centrePhotos.map((photo) => (
              <div
                key={photo.id}
                className="bg-white border border-[#E8E2D2] rounded-2xl overflow-hidden shadow-2xs"
              >
                <PetImage
                  src={photo.url}
                  alt={photo.title}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-3">
                  <p className="text-xs font-bold text-[#163018]">
                    {photo.title}
                  </p>
                  <p className="text-[11px] text-[#4A554A]">{photo.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
