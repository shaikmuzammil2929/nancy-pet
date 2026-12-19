"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  PawPrint,
  Package,
  Image as ImageIcon,
  FolderOpen,
  MessageSquareQuote,
  Truck,
  Inbox,
  Phone,
  Menu as MenuIcon,
  Search,
  Settings,
  Users,
  LogOut,
  ExternalLink,
  X,
  Bell,
  ShieldCheck,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const ADMIN_NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/pages", label: "Pages & Sections", icon: FileText },
  { href: "/admin/services", label: "Services", icon: PawPrint },
  { href: "/admin/packages", label: "Monthly Packages", icon: Package },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/media", label: "Media Library", icon: FolderOpen },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/doorstep", label: "Doorstep Services", icon: Truck },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/contact", label: "Contact Info", icon: Phone },
  { href: "/admin/navigation", label: "Navigation & Footer", icon: MenuIcon },
  { href: "/admin/seo", label: "SEO Metadata", icon: Search },
  { href: "/admin/settings", label: "Banners & About", icon: Settings },
  { href: "/admin/users", label: "Admin Users", icon: Users },
];

export default function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string>("Admin");
  const [newEnquiryCount, setNewEnquiryCount] = useState<number>(0);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.email) setAdminEmail(data.user.email);
    });
    supabase
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "New")
      .then(({ count }) => {
        if (typeof count === "number") setNewEnquiryCount(count);
      });
  }, [pathname]);

  const handleLogout = async () => {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
  };

  const NavItems = () => (
    <nav className="space-y-1 px-3 py-4">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition ${
              active
                ? "bg-[#D4AF37] text-[#163018] shadow-sm"
                : "text-[#E8E2D2] hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </span>
            {item.href === "/admin/enquiries" && newEnquiryCount > 0 && (
              <span className="bg-red-500 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                {newEnquiryCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F4F0E6] text-[#1A2E1A] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#163018] text-white shadow-xl z-30">
        <div className="p-4 border-b border-white/10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#D4AF37] text-[#163018] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="font-serif-heading text-sm font-extrabold text-white leading-tight">
              Nancy Pet CMS
            </p>
            <p className="text-[10px] text-[#D4AF37] font-semibold">
              Production Admin
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <NavItems />
        </div>

        <div className="p-3 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2 rounded-xl transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Live Website
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-200 text-xs font-bold py-2 rounded-xl cursor-pointer transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-[#163018] text-white h-full flex flex-col shadow-2xl">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
                <span className="font-serif-heading text-base font-extrabold">
                  Nancy Pet CMS
                </span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <NavItems />
            </div>
            <div className="p-3 border-t border-white/10 space-y-2">
              <Link
                href="/"
                target="_blank"
                className="w-full flex items-center justify-center gap-1.5 bg-white/10 text-white text-xs font-bold py-2 rounded-xl"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                View Live Website
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-1.5 bg-red-500/20 text-red-200 text-xs font-bold py-2 rounded-xl cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#E5DEC9] px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-[#F9F6EE] border border-[#E5DEC9] text-[#1E4620]"
              aria-label="Open Admin Menu"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-serif-heading text-lg sm:text-xl font-extrabold text-[#163018] truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-[11px] sm:text-xs text-[#4A554A] truncate">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/admin/enquiries"
              className="relative p-2 rounded-xl bg-[#F9F6EE] border border-[#E5DEC9] text-[#1E4620]"
              title="Enquiries"
            >
              <Bell className="w-4 h-4" />
              {newEnquiryCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {newEnquiryCount}
                </span>
              )}
            </Link>
            <div className="hidden sm:flex items-center gap-2 bg-[#F9F6EE] border border-[#E5DEC9] px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-[#163018] max-w-[160px] truncate">
                {adminEmail}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
