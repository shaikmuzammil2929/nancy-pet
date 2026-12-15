"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bath,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crown,
  Home as HomeIcon,
  MessageCircle,
  PawPrint,
  Phone,
  Plus,
  Scissors,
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
import RevealOnScroll from "@/components/RevealOnScroll";

function ServiceFooterIcon({
  type,
}: {
  type?: "bath" | "scissors" | "nail" | "teeth";
}) {
  switch (type) {
    case "bath":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0"
        >
          <path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1Z" />
          <path d="M6 12V5a2 2 0 0 1 2-2h3v2.25" />
          <circle cx="14" cy="7" r="1.5" />
          <circle cx="17.5" cy="9" r="1" />
          <circle cx="11.5" cy="9.5" r="1" />
        </svg>
      );
    case "scissors":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0"
        >
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <line x1="20" y1="4" x2="8.12" y2="15.88" />
          <line x1="14.47" y1="14.48" x2="20" y2="20" />
          <line x1="8.12" y1="8.12" x2="12" y2="12" />
        </svg>
      );
    case "nail":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0"
        >
          <path d="M14.5 3.5a2.5 2.5 0 0 1 3.5 3.5L8.5 16.5a2.5 2.5 0 0 1-3.5-3.5L14.5 3.5Z" />
          <path d="M12 6l6 6" />
          <path d="M15 14l4 4" />
          <circle cx="6.5" cy="17.5" r="1.5" />
        </svg>
      );
    case "teeth":
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0"
        >
          <path d="M7 4c-2.2 0-4 1.8-4 4.2 0 2.5 1.1 4.8 1.8 7.5.5 2 1.2 4.3 2.5 4.3 1.2 0 1.6-1.9 2.2-3.6.4-1.2 1.1-1.9 2.5-1.9s2.1.7 2.5 1.9c.6 1.7 1 3.6 2.2 3.6 1.3 0 2-2.3 2.5-4.3.7-2.7 1.8-5 1.8-7.5C21 5.8 19.2 4 17 4c-1.8 0-3.2 1-5 1s-3.2-1-5-1Z" />
          <path d="M18 2v3M16.5 3.5h3" />
        </svg>
      );
  }
}

export default function HomePage() {
  const { data } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<CategoryItem | null>(
    null
  );
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [offerPopupOpen, setOfferPopupOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const baScrollRef = useRef<HTMLDivElement | null>(null);

  const heroSlides = [
    {
      eyebrow: data.banners.heroEyebrow,
      title: data.banners.heroTitle,
      subtitle: data.banners.heroSubtitle,
      image: data.banners.heroImage,
      ctaText: "Enquire on WhatsApp",
      waMsg:
        "Hello Nancy Pet Grooming! I would like to enquire about pet grooming services.",
    },
    {
      eyebrow: "Home Convenience",
      title: "Doorstep Pet\nGrooming",
      subtitle: "Sanitized Tools • Calm & Stress-Free Home Spa",
      image:
        "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1200&q=85",
      ctaText: "Book Doorstep",
      waMsg:
        "Hello Nancy Pet Grooming! I want to enquire about Doorstep Pet Grooming at my home.",
    },
    {
      eyebrow: "Complete Monthly Care",
      title: "Monthly Spa\n₹2,999 / Month",
      subtitle: "4 Weekly Sessions • Spa Bath & Best Service",
      image: "/images/package-grand-bg.png",
      ctaText: "Get Monthly Plan",
      waMsg:
        "Hello Nancy Pet Grooming! I want to enquire about the ₹2,999/Month Complete Care Package.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  useEffect(() => {
    if (sessionStorage.getItem("nancy_offer_seen")) return;
    const t = setTimeout(() => {
      setOfferPopupOpen(true);
      sessionStorage.setItem("nancy_offer_seen", "1");
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  const currentSlide = heroSlides[activeSlide];

  const gridServices = data.services
    .filter((s) => s.featuredInGrid)
    .sort((a, b) => (a.gridOrder || 99) - (b.gridOrder || 99))
    .slice(0, 4);

  const beforeAfterItems = data.gallery.filter(
    (g) => g.category === "Before & After"
  );

  const scrollBeforeAfter = (dir: "left" | "right") => {
    if (!baScrollRef.current) return;
    const amount = baScrollRef.current.clientWidth * 0.85;
    baScrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="pb-6">
      {/* 1. DYNAMIC HERO SLIDER (Bright on Mobile + Animated BG) */}
      <section className="px-4 md:px-6 pt-3 md:pt-5">
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-[#F5EFE0] border border-[#E5DCC7] shadow-sm min-h-[215px] sm:min-h-[250px] md:min-h-[340px] flex items-center">
          <img
            key={currentSlide.image}
            src={currentSlide.image}
            alt={currentSlide.title}
            className="absolute inset-0 w-full h-full object-cover object-right md:object-center brightness-105 contrast-[1.03] animate-hero-bg transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F9F6EE]/88 via-[#F9F6EE]/45 md:via-[#F9F6EE]/65 to-transparent" />

          <div className="relative z-10 p-4 sm:p-6 md:p-10 max-w-[70%] md:max-w-[54%]">
            <p className="text-[11px] sm:text-xs md:text-sm font-bold text-[#1E4620] mb-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
              {currentSlide.eyebrow}
            </p>
            <h1 className="font-serif-heading text-[22px] sm:text-[28px] md:text-[40px] leading-[1.12] font-extrabold text-[#163018] whitespace-pre-line drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]">
              {currentSlide.title}
            </h1>
            <p className="text-[11px] sm:text-xs md:text-sm font-semibold text-[#2E3D2E] mt-2 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
              {currentSlide.subtitle}
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <a
                href={getWhatsAppUrl(
                  data.business.whatsappNumber,
                  currentSlide.waMsg
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#1E4620] hover:bg-[#163618] text-white text-xs md:text-sm font-semibold px-3.5 md:px-5 py-2 md:py-2.5 rounded-full shadow-md active:scale-95 transition"
              >
                <MessageCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span>{currentSlide.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={getCallUrl(data.business.phone)}
                className="hidden sm:inline-flex items-center gap-1.5 bg-white/95 hover:bg-white text-[#1E4620] border border-[#1E4620]/30 text-xs md:text-sm font-bold px-3.5 md:px-4 py-2 md:py-2.5 rounded-full shadow-xs transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {data.business.phone}</span>
              </a>
            </div>
          </div>

          <button
            onClick={() =>
              setActiveSlide(
                (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
              )
            }
            aria-label="Previous Slide"
            className="hidden sm:flex absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#1E4620] items-center justify-center shadow-sm cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() =>
              setActiveSlide((prev) => (prev + 1) % heroSlides.length)
            }
            aria-label="Next Slide"
            className="hidden sm:flex absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#1E4620] items-center justify-center shadow-sm cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-center items-center gap-1.5 mt-2.5">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              aria-label={`Hero slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeSlide === idx
                  ? "w-6 bg-[#1E4620]"
                  : "w-2.5 bg-[#D5CCB8] hover:bg-[#B8AF9B]"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. 5-ITEM CATEGORY ICON ROW */}
      <RevealOnScroll variant="fade-up" delayMs={60}>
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
      </RevealOnScroll>

      {/* 3. GRAND PET SPA & GROOMING PACKAGES BANNER (Full BG visible on mobile) */}
      <RevealOnScroll variant="zoom-in" delayMs={90}>
        <section className="px-4 md:px-6 mt-4 md:mt-6">
          <div className="rounded-2xl md:rounded-3xl overflow-hidden border border-[#E5DCC7] shadow-md bg-[#FFF5DE]">
            {/* Mobile Full Image at Top so 100% of puppy, cat, duck & crown are visible */}
            <div className="md:hidden w-full">
              <img
                src={data.banners.packageBgImage}
                alt="Pet Spa & Grooming Packages"
                className="w-full h-auto object-contain block"
              />
            </div>

            <div className="relative flex items-center md:min-h-[220px]">
              <div
                className="hidden md:block absolute inset-0 bg-cover bg-left-center pointer-events-none"
                style={{
                  backgroundImage: `url('${data.banners.packageBgImage}')`,
                }}
              />
              <div className="relative z-10 w-full md:ml-auto md:w-[52%] p-4 sm:p-6 md:p-8 flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif-heading text-lg sm:text-2xl md:text-3xl font-extrabold text-[#163018] leading-snug">
                    {data.banners.packageTitle.replace("\n", " ")}
                  </h2>
                  <p className="text-xs sm:text-sm md:text-base font-semibold text-[#2E3D2E] mt-1">
                    Starting from{" "}
                    <span className="text-lg sm:text-xl md:text-2xl font-extrabold text-[#8B6914]">
                      {data.banners.packagePrice}
                    </span>{" "}
                    <span className="text-[11px] sm:text-xs font-medium">
                      /Month
                    </span>
                  </p>
                </div>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-1.5 bg-[#B88B28] hover:bg-[#9E751E] text-white text-xs font-bold px-4 py-2.5 md:px-5 rounded-full shadow-sm active:scale-95 transition shrink-0"
                >
                  <span>View Packages</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* 4. OUR SERVICES — EXACT 2x2 BENTO GRID */}
      <RevealOnScroll variant="fade-up" delayMs={100}>
        <section className="px-4 md:px-6 mt-5 md:mt-7">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-serif-heading text-[20px] md:text-2xl font-extrabold text-[#163018]">
              Our Services
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-xs md:text-sm font-bold text-[#1A431C] hover:underline"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            {gridServices.map((service) => (
              <button
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="group w-full flex flex-col rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md border border-[#E5DEC9] active:scale-[0.98] transition-all duration-200 text-left cursor-pointer"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#EFE8D8]">
                  <PetImage
                    src={service.image}
                    fallbackSrc={service.fallbackImage}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-white text-[#1A431C] text-[11px] sm:text-[12px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm">
                    {service.price}
                  </span>
                </div>

                <div className="w-full h-11 sm:h-12 bg-[#1A431C] group-hover:bg-[#143516] px-2.5 sm:px-3.5 flex items-center transition-colors">
                  <ServiceFooterIcon type={service.iconType} />
                  <span className="w-[1px] h-5 bg-white/35 mx-2 sm:mx-2.5 shrink-0" />
                  <span className="text-[12px] sm:text-[14px] font-bold text-white tracking-wide truncate">
                    {service.shortTitle || service.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </RevealOnScroll>

      {/* 5. GRAND DOORSTEP GROOMING BANNER */}
      <RevealOnScroll variant="fade-left" delayMs={100}>
        <section className="px-4 md:px-6 mt-5 md:mt-7">
          <div className="relative rounded-2xl md:rounded-3xl bg-gradient-to-br from-[#163618] via-[#1E4620] to-[#2B5D2E] text-white p-5 sm:p-6 md:p-8 shadow-lg border border-[#D4AF37]/40 overflow-hidden">
            <div className="absolute -right-6 -top-6 opacity-10 pointer-events-none">
              <PawPrint className="w-36 h-36 text-[#D4AF37]" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center shrink-0">
                  <Truck className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">
                    <Crown className="w-3 h-3 fill-current" />
                    Home Pet Spa
                  </span>
                  <h2 className="font-serif-heading text-xl md:text-2xl font-extrabold leading-snug mt-0.5">
                    {data.banners.doorstepTitle}
                  </h2>
                  <p className="text-xs md:text-sm text-[#E8E2D2] mt-1 max-w-xl leading-relaxed">
                    {data.banners.doorstepSubtitle}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={getWhatsAppUrl(
                    data.business.whatsappNumber,
                    "Hello Nancy Pet Grooming! I want to enquire about Doorstep Pet Grooming at my home."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1FB857] text-[#0E2411] text-xs font-extrabold px-4 py-2.5 rounded-full shadow-sm transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Doorstep</span>
                </a>
                <Link
                  href="/doorstep-services"
                  className="inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-full transition"
                >
                  <span>Explore Doorstep</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* 6. EXACT ABOUT US SECTION */}
      <RevealOnScroll variant="fade-right" delayMs={100}>
        <section className="px-4 md:px-6 mt-5 md:mt-7">
          <div className="relative bg-gradient-to-br from-[#FFFDF8] via-[#FAF3E3] to-[#F3E7CC] border border-[#E2D4B5] rounded-2xl md:rounded-3xl overflow-hidden shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-5 relative min-h-[190px] md:min-h-[260px] overflow-hidden border-b-2 md:border-b-0 md:border-r-2 border-[#D4AF37]/50">
                <PetImage
                  src="/images/hero-bg.png"
                  alt="Nancy Pet Grooming Puppy and Cat"
                  className="w-full h-full object-cover object-right md:object-center"
                />
              </div>

              <div className="md:col-span-7 p-5 md:p-7 flex flex-col justify-center relative">
                <PawPrint className="w-7 h-7 text-[#D4AF37]/70 fill-[#D4AF37]/60 absolute top-4 right-4" />

                <div className="flex justify-center md:justify-start mb-1">
                  <img
                    src="/images/logo.png"
                    alt="Nancy Pet Grooming"
                    className="h-12 w-auto object-contain mix-blend-multiply"
                  />
                </div>

                <h2 className="font-serif-heading text-2xl md:text-3xl font-extrabold text-[#163018] text-center md:text-left">
                  About Us
                </h2>

                <div className="flex items-center justify-center md:justify-start gap-2 my-2">
                  <span className="h-[1px] w-14 bg-[#D4AF37]" />
                  <Crown className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                  <span className="h-[1px] w-14 bg-[#D4AF37]" />
                </div>

                <p className="text-xs md:text-sm text-[#2E3D2E] leading-relaxed text-center md:text-left">
                  {data.about.intro}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 border border-[#1E4620] text-[#1E4620] hover:bg-[#1E4620] hover:text-white text-xs font-bold px-4 py-2 rounded-full transition"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="h-5 w-[1px] bg-[#D4AF37]/60 hidden sm:inline-block" />
                  <a
                    href={getCallUrl(data.business.phone)}
                    className="inline-flex items-center gap-1.5 text-xs md:text-sm font-extrabold text-[#8B6914] hover:underline"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {data.business.phone}</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="h-1.5 w-full bg-gradient-to-r from-[#D4AF37] via-[#1E4620] to-[#D4AF37]" />
          </div>
        </section>
      </RevealOnScroll>

      {/* 7. WHY CHOOSE NANCY PET GROOMING? */}
      <RevealOnScroll variant="fade-up" delayMs={100}>
        <section className="px-4 md:px-6 mt-7">
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <span className="hidden sm:block h-[1px] w-12 bg-[#D4AF37]" />
            <PawPrint className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            <h2 className="font-serif-heading text-[18px] sm:text-xl md:text-2xl font-extrabold text-[#163018] text-center">
              Why Choose{" "}
              <span className="text-[#B88B28]">Nancy Pet Grooming?</span>
            </h2>
            <PawPrint className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            <span className="hidden sm:block h-[1px] w-12 bg-[#D4AF37]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {data.about.whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5DEC9] rounded-2xl p-4 shadow-xs flex items-start gap-3 hover:shadow-md transition"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    idx % 2 === 0
                      ? "bg-[#E9F3E6] text-[#1E4620]"
                      : "bg-[#F9F0D8] text-[#B88B28]"
                  }`}
                >
                  {idx === 0 && <Scissors className="w-5 h-5" />}
                  {idx === 1 && <Plus className="w-5 h-5" />}
                  {idx === 2 && <HomeIcon className="w-5 h-5" />}
                  {idx === 3 && <MessageCircle className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#163018] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#4A554A] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </RevealOnScroll>

      {/* 8. HORIZONTAL SWIPEABLE BEFORE & AFTER TRANSFORMATIONS */}
      {beforeAfterItems.length > 0 && (
        <RevealOnScroll variant="zoom-in" delayMs={100}>
          <section className="px-4 md:px-6 mt-6">
            <div className="rounded-3xl bg-gradient-to-r from-[#1E4620] to-[#2B5D2E] p-4 sm:p-5 md:p-6 shadow-md">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2">
                  <PawPrint className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37] shrink-0" />
                  <h2 className="font-serif-heading text-base sm:text-xl md:text-2xl font-extrabold text-white">
                    Before & After{" "}
                    <span className="text-[#D4AF37]">Transformations</span>
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => scrollBeforeAfter("left")}
                    aria-label="Swipe Left"
                    className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => scrollBeforeAfter("right")}
                    aria-label="Swipe Right"
                    className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs font-bold px-3 py-1.5 rounded-full transition"
                  >
                    <span>Gallery</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Horizontal Swipeable Strip */}
              <div
                ref={baScrollRef}
                className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
              >
                {beforeAfterItems.map((item) => (
                  <div
                    key={item.id}
                    className="snap-start shrink-0 w-[88%] sm:w-[75%] md:w-[62%] bg-[#FAF5EA] rounded-2xl p-3 sm:p-4 flex flex-col gap-3"
                  >
                    <div className="relative grid grid-cols-2 gap-2 items-center">
                      <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                        <PetImage
                          src={item.beforeUrl || item.url}
                          alt={`${item.title} Before`}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1.5 left-1.5 bg-black/75 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                          Before
                        </span>
                      </div>
                      <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                        <PetImage
                          src={item.afterUrl || item.url}
                          alt={`${item.title} After`}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1.5 left-1.5 bg-[#1E4620] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                          After
                        </span>
                      </div>
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white text-[#1E4620] shadow-md flex items-center justify-center border border-[#E5DEC9]">
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="px-1">
                      <div className="flex items-center gap-2">
                        <PawPrint className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37] shrink-0" />
                        <h3 className="font-serif-heading text-sm sm:text-base font-extrabold text-[#163018]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#4A554A] mt-0.5">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[10.5px] text-[#DFD8C5] text-center mt-2 md:hidden">
                ← Swipe sideways to view more transformations →
              </p>
            </div>
          </section>
        </RevealOnScroll>
      )}

      {/* 9. CUSTOMER REVIEWS & TESTIMONIALS */}
      <RevealOnScroll variant="fade-up" delayMs={100}>
        <section className="px-4 md:px-6 mt-6">
          <h2 className="font-serif-heading text-[19px] md:text-2xl font-extrabold text-[#163018] mb-3">
            Happy Pet Parents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {data.testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white border border-[#E8E2D2] rounded-2xl p-4 shadow-2xs flex flex-col justify-between hover:shadow-md transition"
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
      </RevealOnScroll>

      {/* POPUP MODAL 1: CATEGORY ICON CLICK DETAIL */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-[#F9F6EE] w-full max-w-[400px] rounded-3xl p-5 border border-[#E5DEC9] shadow-2xl animate-pop-in">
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
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-[#F9F6EE] w-full max-w-[400px] rounded-3xl overflow-hidden border border-[#E5DEC9] shadow-2xl animate-pop-in">
            <div className="relative aspect-[16/10]">
              <PetImage
                src={selectedService.image}
                fallbackSrc={selectedService.fallbackImage}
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
                  {selectedService.shortTitle || selectedService.title}
                </h3>
                <span className="text-lg font-extrabold text-[#1E4620]">
                  {selectedService.price}
                </span>
              </div>
              <p className="text-xs font-semibold text-[#8B6914] mt-0.5 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Duration: {selectedService.duration} • Certified Pet Stylists
              </p>
              <p className="text-sm text-[#3E4C3E] mt-2.5 leading-relaxed">
                {selectedService.fullDescription}
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-[#1E4620]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Available at Studio & Doorstep</span>
              </div>
              <WhatsAppCallButtons
                className="mt-4"
                whatsappMessage={`Hello Nancy Pet Grooming! I want to enquire about ${selectedService.title} (${selectedService.price}).`}
                whatsappLabel="Enquire on WhatsApp"
              />
            </div>
          </div>
        </div>
      )}

      {/* POPUP MODAL 3: WELCOME MONTHLY OFFER POPUP */}
      {offerPopupOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#F9F6EE] w-full max-w-[390px] rounded-3xl overflow-hidden border-2 border-[#D4AF37] shadow-2xl animate-pop-in">
            <div className="relative">
              <img
                src="/images/package-grand-bg.png"
                alt="Monthly Package Offer"
                className="w-full h-auto object-contain block"
              />
              <button
                onClick={() => setOfferPopupOpen(false)}
                aria-label="Close Offer"
                className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/95 text-[#1E4620] shadow-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 text-center">
              <span className="inline-flex items-center gap-1 bg-[#1E4620] text-[#D4AF37] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
                <Crown className="w-3 h-3 fill-current" />
                Monthly Special Offer
              </span>
              <h3 className="font-serif-heading text-2xl font-extrabold text-[#163018] mt-2">
                ₹2,999 / Month
              </h3>
              <p className="text-xs text-[#3E4C3E] mt-1 leading-relaxed">
                Complete care every month — 1st & 3rd Week Spa Bath + 2nd & 4th
                Week Best Service!
              </p>
              <WhatsAppCallButtons
                className="mt-4 justify-center"
                whatsappMessage="Hello Nancy Pet Grooming! I saw the ₹2,999/Month Complete Care offer and would like to enquire."
                whatsappLabel="Enquire on WhatsApp"
                callLabel="Call 9177661059"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
