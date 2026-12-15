"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Bell,
  User,
  Home,
  PawPrint,
  Package,
  Truck,
  Phone,
  X,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  Image as ImageIcon,
  Info,
  Globe,
  Share2,
  PlayCircle,
  ArrowRight,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { getCallUrl, getWhatsAppUrl } from "@/lib/siteData";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: PawPrint },
  { href: "/doorstep-services", label: "Doorstep Services", icon: Truck },
  { href: "/packages", label: "Monthly Packages", icon: Package },
  { href: "/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/about", label: "About Us", icon: Info },
  { href: "/contact", label: "Contact Us", icon: Phone },
];

const MOBILE_BOTTOM_TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/packages", label: "Packages", icon: Package },
  { href: "/services", label: "Services", icon: PawPrint },
  { href: "/doorstep-services", label: "Doorstep", icon: Truck },
  { href: "/contact", label: "Contact", icon: Phone },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data } = useSiteData();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const defaultWaUrl = getWhatsAppUrl(
    data.business.whatsappNumber,
    "Hello Nancy Pet Grooming! I would like to enquire about your pet grooming services & ₹2,999 monthly package."
  );

  return (
    <div className="min-h-screen bg-[#F2EDE2] flex justify-center text-[#1A2E1A]">
      <div className="w-full max-w-[460px] md:max-w-5xl lg:max-w-6xl bg-[#F9F6EE] min-h-screen shadow-2xl relative flex flex-col overflow-x-hidden">
        {/* TOP HEADER */}
        <header className="sticky top-0 z-30 bg-[#F9F6EE]/95 backdrop-blur-md px-4 md:px-6 py-2 flex items-center justify-between border-b border-[#EAE3D2]">
          {/* Left: Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="p-2 rounded-xl hover:bg-[#EFE9D8] active:scale-95 transition cursor-pointer"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-6 h-6 text-[#1E4620]" />
            </button>
          </div>

          {/* Center / Brand Logo Section (no white patch, larger size) */}
          <Link
            href="/"
            className="flex items-center justify-center shrink-0"
            aria-label="Nancy Pet Grooming Home"
          >
            <img
              src="/images/logo.png"
              alt="Nancy Pet Grooming Logo"
              className="h-14 sm:h-16 md:h-16 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          {/* Desktop Quick Nav */}
          <nav className="hidden lg:flex items-center gap-1 ml-4">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                    active
                      ? "bg-[#1E4620] text-white"
                      : "text-[#1E2B1E] hover:bg-[#EFE9D8]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2 relative">
            <button
              onClick={() => setNotifOpen((o) => !o)}
              className="relative p-2 rounded-full hover:bg-[#EFE9D8] active:scale-95 transition cursor-pointer"
              aria-label="Offers and Notifications"
            >
              <Bell className="w-5 h-5 text-[#1E4620]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-[#F9F6EE]" />
            </button>

            <Link
              href="/admin"
              className="w-8 h-8 rounded-full bg-[#1E4620] text-white flex items-center justify-center shadow-sm hover:bg-[#163618] active:scale-95 transition"
              aria-label="Admin Panel"
              title="Admin Panel"
            >
              <User className="w-4 h-4" />
            </Link>

            {/* Notification Popover */}
            {notifOpen && (
              <div className="absolute right-0 top-12 w-72 bg-white border border-[#E8E2D2] rounded-2xl shadow-xl p-4 z-50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold text-[#1E4620] uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Special Offer
                  </span>
                  <button
                    onClick={() => setNotifOpen(false)}
                    className="text-[#4A554A] hover:text-[#1E4620]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-[#2E3D2E] font-semibold">
                  Monthly Complete Care Package at just{" "}
                  <span className="text-[#8B6914] font-extrabold">₹2,999/Month</span>{" "}
                  (4 weekly sessions)!
                </p>
                <div className="mt-3 flex gap-2">
                  <Link
                    href="/packages"
                    onClick={() => setNotifOpen(false)}
                    className="flex-1 text-center bg-[#1E4620] text-white text-xs font-bold py-2 rounded-full"
                  >
                    View Package
                  </Link>
                  <a
                    href={defaultWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-[#B88B28] text-white text-xs font-bold py-2 rounded-full"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* SLIDE-OUT NAVIGATION DRAWER */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setDrawerOpen(false)}
            />
            <aside className="relative z-10 w-72 max-w-[85vw] bg-[#F9F6EE] h-full shadow-2xl border-r border-[#E8E2D2] flex flex-col p-5 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-[#E8E2D2]">
                <img
                  src="/images/logo.png"
                  alt="Nancy Pet Grooming"
                  className="h-12 w-auto object-contain mix-blend-multiply"
                />
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 rounded-full bg-white border border-[#E8E2D2] text-[#1E4620]"
                  aria-label="Close Menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 space-y-1 flex-1">
                {NAV_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition ${
                        active
                          ? "bg-[#1E4620] text-white"
                          : "text-[#1E2B1E] hover:bg-[#EFE9D8]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4" />
                        {item.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </Link>
                  );
                })}

                <div className="pt-3 mt-3 border-t border-[#E8E2D2] space-y-1">
                  <Link
                    href="/admin"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#1E4620] hover:bg-[#EFE9D8]"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Admin Panel
                  </Link>
                  <Link
                    href="/privacy-policy"
                    onClick={() => setDrawerOpen(false)}
                    className="block px-3.5 py-2 text-xs font-semibold text-[#4A554A] hover:text-[#1E4620]"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms"
                    onClick={() => setDrawerOpen(false)}
                    className="block px-3.5 py-2 text-xs font-semibold text-[#4A554A] hover:text-[#1E4620]"
                  >
                    Terms & Conditions
                  </Link>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8E2D2] space-y-2">
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#1E4620] text-white text-xs font-bold py-2.5 rounded-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
                <a
                  href={getCallUrl(data.business.phone)}
                  className="w-full flex items-center justify-center gap-2 bg-[#B88B28] text-white text-xs font-bold py-2.5 rounded-full"
                >
                  <Phone className="w-4 h-4" />
                  Call {data.business.phone}
                </a>
              </div>
            </aside>
          </div>
        )}

        {/* MAIN PAGE CONTENT */}
        <main className="flex-1">{children}</main>

        {/* FOOTER */}
        <footer className="bg-[#163018] text-[#F9F6EE] px-5 pt-8 pb-24 md:pb-8 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="inline-block mb-3 rounded-2xl bg-[#F9F6EE]/95 px-3 py-1.5 shadow-sm">
                <img
                  src="/images/logo.png"
                  alt="Nancy Pet Grooming"
                  className="h-14 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <p className="text-xs text-[#DFD8C5] leading-relaxed">
                Safe, hygienic, and loving pet grooming at our studio and at your
                doorstep. Clean Pet • Happy Pet • Healthy Pet.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <a
                  href={data.business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#163018] transition"
                >
                  <Globe className="w-4 h-4" />
                </a>
                <a
                  href={data.business.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="p-2 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#163018] transition"
                >
                  <Share2 className="w-4 h-4" />
                </a>
                <a
                  href={data.business.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="p-2 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#163018] transition"
                >
                  <PlayCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-serif-heading text-base font-bold text-[#D4AF37] mb-3">
                Quick Links
              </h3>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-[#E8E2D2]">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-[#D4AF37] transition">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/admin" className="hover:text-[#D4AF37] transition">
                    Admin Panel
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#D4AF37] transition">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#D4AF37] transition">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif-heading text-base font-bold text-[#D4AF37] mb-3">
                Direct Enquiry
              </h3>
              <p className="text-xs text-[#DFD8C5] mb-1">
                Phone / WhatsApp:{" "}
                <a
                  href={getCallUrl(data.business.phone)}
                  className="font-bold text-white underline"
                >
                  +91 {data.business.phone}
                </a>
              </p>
              <p className="text-xs text-[#DFD8C5] mb-1">{data.business.workingHours}</p>
              <p className="text-xs text-[#DFD8C5] mb-3">{data.business.address}</p>
              <div className="flex gap-2">
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#25D366] text-[#0E2411] font-bold text-xs px-3.5 py-2 rounded-full"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <a
                  href={getCallUrl(data.business.phone)}
                  className="inline-flex items-center gap-1.5 bg-[#D4AF37] text-[#163018] font-bold text-xs px-3.5 py-2 rounded-full"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Now
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/15 mt-6 pt-4 pb-2 text-center text-[11px] text-[#C8C0AE]">
            © {new Date().getFullYear()} {data.business.name}. All rights reserved.
          </div>
        </footer>

        {/* FLOATING WHATSAPP BUTTON ON ALL PAGES */}
        <a
          href={defaultWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 flex items-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-[#0B2210] font-extrabold text-xs px-3.5 py-2.5 md:px-4 md:py-3 rounded-full shadow-xl border-2 border-white active:scale-95 transition"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>

        {/* FIXED BOTTOM NAVIGATION BAR (Mobile) */}
        <nav className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[460px] bg-white/95 backdrop-blur-md border-t border-[#E5DEC9] px-2 py-2 flex items-center justify-between z-40">
          {MOBILE_BOTTOM_TABS.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition ${
                  isActive
                    ? "bg-[#1E4620] text-white shadow-sm"
                    : "text-[#2A3B2A] hover:bg-[#F5EFE0]"
                }`}
              >
                <IconComponent className="w-4 h-4 mb-0.5" />
                <span className="text-[10px] font-bold">{tab.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
