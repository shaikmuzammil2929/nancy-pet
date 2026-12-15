"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bath,
  CheckCircle2,
  Crown,
  MessageCircle,
  PawPrint,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  X,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import {
  CategoryItem,
  getCallUrl,
  getWhatsAppUrl,
  ServiceItem,
} from "@/lib/siteData";
import PetImage from "@/components/PetImage";
import WhatsAppCallButtons from "@/components/WhatsAppCallButtons";

export default function HomePage() {
  const { data } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<CategoryItem | null>(
    null
  );
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [activeSlide, setActiveSlide] = useState(0);

  // Strict 1-2 / 3-4 order for the 2x2 grid
  const gridServices = data.services
    .filter((s) => s.featuredInGrid)
    .sort((a, b) => (a.gridOrder || 99) - (b.gridOrder || 99))
    .slice(0, 4);

  const beforeAfterItems = data.gallery.filter(
    (g) => g.category === "Before & After"
  );

  return (
    <div className="pb-6">
      {/* 1. HERO BANNER (image copy 2.png as animated background) */}
      <section className="px-4 md:px-6 pt-3 md:pt-5">
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-[#F5EFE0] border border-[#E5DCC7] shadow-sm min-h-[205px] md:min-h-[320px] flex items-center">
          {/* Animated Hero Background Image (image copy 2.png) */}
          <img
            src={data.banners.heroImage}
            alt="Nancy Pet Grooming Puppy and Ragdoll Cat"
            className="absolute inset-0 w-full h-full object-cover object-right md:object-center animate-hero-bg"
          />
          {/* Smooth Cream Gradient Overlay for Crisp Readability on Left */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F6F0E2] via-[#F6F0E2]/85 md:via-[#F6F0E2]/70 to-transparent" />

          {/* Left Content */}
          <div className="relative z-10 p-4 sm:p-6 md:p-10 max-w-[68%] md:max-w-[52%]">
            <p className="text-xs md:text-sm font-semibold text-[#2E4A2E] mb-0.5">
              {data.banners.heroEyebrow}
            </p>
            <h1 className="font-serif-heading text-[21px] sm:text-[26px] md:text-[38px] leading-[1.15] font-extrabold text-[#163018] whitespace-pre-line">
              {data.banners.heroTitle}
            </h1>
            <p className="text-[11px] sm:text-xs md:text-sm font-medium text-[#4A554A] mt-2">
              {data.banners.heroSubtitle}
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <a
                href={getWhatsAppUrl(
                  data.business.whatsappNumber,
                  "Hello Nancy Pet Grooming! I would like to enquire about pet grooming services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#1E4620] hover:bg-[#163618] text-white text-xs md:text-sm font-semibold px-3.5 md:px-5 py-2 md:py-2.5 rounded-full shadow-md active:scale-95 transition"
              >
                <MessageCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span>Enquire on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={getCallUrl(data.business.phone)}
                className="hidden sm:inline-flex items-center gap-1.5 bg-white/90 hover:bg-white text-[#1E4620] border border-[#1E4620]/30 text-xs md:text-sm font-bold px-3.5 md:px-4 py-2 md:py-2.5 rounded-full shadow-xs transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {data.business.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Slider Pagination Dots */}
        <div className="flex justify-center items-center gap-1.5 mt-2.5">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              aria-label={`Hero slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeSlide === idx
                  ? "w-5 bg-[#1E4620]"
                  : "w-2.5 bg-[#D5CCB8] hover:bg-[#B8AF9B]"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. 5-ITEM CATEGORY ICON ROW (Clickable) */}
      <section className="px-4 md:px-6 mt-4">
        <div className="grid grid-cols-5 gap-2 md:gap-4">
          {data.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat)}
              className="group bg-[#FFFDF8] hover:bg-white border border-[#E5DEC9] hover:border-[#1E4620] rounded-2xl py-2.5 md:py-4 px-1 flex flex-col items-center justify-center shadow-xs hover:shadow-md active:scale-95 transition cursor-pointer"
            >
              <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl bg-[#F7F1E1] group-hover:bg-[#1E4620]/10 flex items-center justify-center mb-1.5 transition">
                {cat.id === "dog" && (
                  <PawPrint className="w-5 h-5 md:w-6 md:h-6 text-[#B8860B]" />
                )}
                {cat.id === "cat" && (
                  <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-[#B8860B]" />
                )}
                {cat.id === "bath" && (
                  <Bath className="w-5 h-5 md:w-6 md:h-6 text-[#B8860B]" />
                )}
                {cat.id === "hair" && (
                  <Scissors className="w-5 h-5 md:w-6 md:h-6 text-[#1E4620]" />
                )}
                {cat.id === "nail" && (
                  <PawPrint className="w-5 h-5 md:w-6 md:h-6 text-[#C59B27]" />
                )}
              </div>
              <span className="text-[10.5px] md:text-xs font-bold text-[#1E2B1E] text-center leading-tight">
                {cat.label.split(" ").map((word, idx) => (
                  <span key={idx} className="block md:inline md:mr-1">
                    {word}
                  </span>
                ))}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. PET SPA & GROOMING PACKAGES BANNER (image copy 4.png as BG) */}
      <section className="px-4 md:px-6 mt-4 md:mt-6">
        <div
          className="relative rounded-2xl md:rounded-3xl overflow-hidden border border-[#E5DCC7] shadow-sm flex items-center min-h-[132px] md:min-h-[180px]"
          style={{
            backgroundImage: `url('${data.banners.packageBgImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="relative z-10 flex items-center w-full">
            <div className="w-[38%] sm:w-[34%] md:w-[28%] h-[132px] md:h-[180px] shrink-0 overflow-hidden">
              <PetImage
                src={data.banners.packageDogImage}
                alt="Pet Spa & Grooming Packages"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-3.5 sm:p-5 md:p-7 flex-1">
              <h2 className="font-serif-heading text-[16px] sm:text-xl md:text-2xl font-extrabold text-[#163018] leading-snug whitespace-pre-line">
                {data.banners.packageTitle}
              </h2>
              <p className="text-xs sm:text-sm md:text-base font-semibold text-[#2E3D2E] mt-1">
                Starting from{" "}
                <span className="text-base sm:text-xl md:text-2xl font-extrabold text-[#8B6914]">
                  {data.banners.packagePrice}
                </span>{" "}
                <span className="text-[11px] sm:text-xs font-medium">/Month</span>
              </p>
              <Link
                href="/packages"
                className="mt-2.5 inline-flex items-center gap-1.5 bg-[#B88B28] hover:bg-[#9E751E] text-white text-[11px] sm:text-xs font-bold px-3.5 py-1.5 md:px-4 md:py-2 rounded-full shadow-xs active:scale-95 transition"
              >
                <span>View Packages</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES — STRICT 2x2 GRID (1-2 on top, 3-4 below) */}
      <section className="px-4 md:px-6 mt-5 md:mt-7">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif-heading text-[20px] md:text-2xl font-extrabold text-[#163018]">
            Our Services
          </h2>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-xs md:text-sm font-bold text-[#1E4620] hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5 md:gap-5">
          {gridServices.map((service) => (
            <button
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group rounded-2xl overflow-hidden bg-white border border-[#E5DEC9] shadow-sm hover:shadow-md active:scale-[0.98] transition flex flex-col text-left cursor-pointer"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#EFE8D8]">
                <PetImage
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute top-2 right-2 bg-white/95 backdrop-blur-xs text-[#1E4620] text-[10px] md:text-xs font-extrabold px-2.5 py-0.5 rounded-full shadow-2xs">
                  {service.price}
                </span>
              </div>
              <div className="w-full bg-[#1E4620] group-hover:bg-[#163618] py-2.5 md:py-3 px-2 text-center transition">
                <span className="text-[13px] md:text-sm font-bold text-white tracking-wide">
                  {service.shortTitle || service.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. DOORSTEP GROOMING BANNER */}
      <section className="px-4 md:px-6 mt-5 md:mt-7">
        <div className="rounded-2xl md:rounded-3xl bg-gradient-to-r from-[#1E4620] to-[#2B5D2E] text-white p-4 sm:p-6 md:p-7 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">
                Home Convenience
              </span>
              <h2 className="font-serif-heading text-lg md:text-2xl font-bold leading-snug">
                {data.banners.doorstepTitle}
              </h2>
              <p className="text-xs md:text-sm text-[#E8E2D2] mt-1 max-w-xl">
                {data.banners.doorstepSubtitle}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={getWhatsAppUrl(
                data.business.whatsappNumber,
                "Hello Nancy Pet Grooming! I want to enquire about Doorstep Pet Grooming at my home."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#25D366] text-[#0E2411] text-xs font-extrabold px-4 py-2.5 rounded-full shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Doorstep</span>
            </a>
            <Link
              href="/doorstep-services"
              className="inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white text-xs font-bold px-4 py-2.5 rounded-full transition"
            >
              <span>Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. ABOUT US SECTION */}
      <section className="px-4 md:px-6 mt-5 md:mt-7">
        <div className="bg-[#FFFDF8] border border-[#E5DEC9] rounded-2xl md:rounded-3xl p-3.5 md:p-6 shadow-xs flex flex-col sm:flex-row gap-4 md:gap-6 items-center relative">
          <PetImage
            src={data.about.image}
            alt="Nancy Pet Grooming Specialist"
            className="w-full sm:w-[38%] md:w-[32%] h-[160px] md:h-[200px] rounded-xl object-cover shrink-0"
          />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-heading text-[18px] md:text-2xl font-extrabold text-[#163018]">
                About Us
              </h2>
              <PawPrint className="w-4 h-4 md:w-5 md:h-5 text-[#D4AF37] fill-[#D4AF37]" />
            </div>
            <p className="text-xs md:text-sm text-[#3E4C3E] leading-relaxed mt-1.5">
              {data.about.intro}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <Link
                href="/about"
                className="inline-flex items-center gap-1 border border-[#1E4620] text-[#1E4620] hover:bg-[#1E4620] hover:text-white text-[11px] md:text-xs font-bold px-3.5 py-1.5 rounded-full transition"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              <a
                href={getCallUrl(data.business.phone)}
                className="inline-flex items-center gap-1 text-[11px] md:text-xs font-bold text-[#8B6914] hover:underline"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {data.business.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section className="px-4 md:px-6 mt-6">
        <h2 className="font-serif-heading text-[19px] md:text-2xl font-extrabold text-[#163018] mb-3">
          Why Choose Nancy Pet Grooming?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {data.about.whyChooseUs.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E8E2D2] rounded-2xl p-4 shadow-2xs"
            >
              <ShieldCheck className="w-5 h-5 text-[#1E4620] mb-2" />
              <h3 className="text-sm font-bold text-[#163018]">{item.title}</h3>
              <p className="text-xs text-[#4A554A] mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. BEFORE & AFTER GROOMING SHOWCASE */}
      {beforeAfterItems.length > 0 && (
        <section className="px-4 md:px-6 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-serif-heading text-[19px] md:text-2xl font-extrabold text-[#163018]">
              Before & After Transformations
            </h2>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#1E4620] hover:underline"
            >
              <span>Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {beforeAfterItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#E8E2D2] rounded-2xl p-3 shadow-2xs"
              >
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                    <PetImage
                      src={item.beforeUrl || item.url}
                      alt={`${item.title} Before`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1.5 left-1.5 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Before
                    </span>
                  </div>
                  <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                    <PetImage
                      src={item.afterUrl || item.url}
                      alt={`${item.title} After`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1.5 left-1.5 bg-[#1E4620] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      After
                    </span>
                  </div>
                </div>
                <p className="text-xs font-bold text-[#163018] mt-2">
                  {item.title}
                </p>
                <p className="text-[11px] text-[#4A554A]">{item.caption}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 9. CUSTOMER REVIEWS & TESTIMONIALS */}
      <section className="px-4 md:px-6 mt-6">
        <h2 className="font-serif-heading text-[19px] md:text-2xl font-extrabold text-[#163018] mb-3">
          Happy Pet Parents
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {data.testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-[#E8E2D2] rounded-2xl p-4 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-0.5 text-[#D4AF37] mb-2">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#2E3D2E] leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#F0EAE0] flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#163018]">{t.name}</p>
                  <p className="text-[10.5px] text-[#4A554A]">{t.petName}</p>
                </div>
                <span className="text-[10px] font-bold bg-[#F7F1E1] text-[#8B6914] px-2 py-0.5 rounded-full">
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* POPUP MODAL 1: CATEGORY ICON CLICK DETAIL */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-[#F9F6EE] w-full max-w-[400px] rounded-3xl p-5 border border-[#E5DEC9] shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8B6914] bg-[#EFE6D2] px-3 py-1 rounded-full flex items-center gap-1">
                <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                Category Details
              </span>
              <button
                onClick={() => setSelectedCategory(null)}
                className="p-1.5 rounded-full bg-white border border-[#E5DEC9] text-[#1E4620] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-serif-heading text-2xl font-extrabold text-[#163018] mt-3">
              {selectedCategory.label}
            </h3>
            <p className="text-sm text-[#3E4C3E] mt-2 leading-relaxed">
              {selectedCategory.description}
            </p>
            <div className="mt-4 p-3 rounded-2xl bg-white border border-[#E5DEC9] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#4A554A]">
                Starting Price
              </span>
              <span className="text-lg font-extrabold text-[#1E4620]">
                {selectedCategory.price}
              </span>
            </div>
            <WhatsAppCallButtons
              className="mt-4"
              whatsappMessage={`Hello Nancy Pet Grooming! I would like to enquire about ${selectedCategory.label} (starting at ${selectedCategory.price}).`}
              whatsappLabel={`WhatsApp for ${selectedCategory.label}`}
            />
          </div>
        </div>
      )}

      {/* POPUP MODAL 2: OUR SERVICES CARD CLICK DETAIL */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-[#F9F6EE] w-full max-w-[400px] rounded-3xl overflow-hidden border border-[#E5DEC9] shadow-2xl">
            <div className="relative h-48">
              <PetImage
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#1E4620] shadow-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-heading text-2xl font-extrabold text-[#163018]">
                  {selectedService.title}
                </h3>
                <span className="text-lg font-extrabold text-[#1E4620]">
                  {selectedService.price}
                </span>
              </div>
              <p className="text-xs font-semibold text-[#8B6914] mt-0.5 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Duration: {selectedService.duration} • Certified Pet Stylists
              </p>
              <p className="text-sm text-[#3E4C3E] mt-2.5 leading-relaxed">
                {selectedService.fullDescription}
              </p>
              <WhatsAppCallButtons
                className="mt-4"
                whatsappMessage={`Hello Nancy Pet Grooming! I want to enquire about ${selectedService.title} (${selectedService.price}).`}
                whatsappLabel="Enquire on WhatsApp"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
