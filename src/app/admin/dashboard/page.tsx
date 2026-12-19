"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  Cloud,
  Database,
  FileText,
  Image as ImageIcon,
  Inbox,
  MessageSquareQuote,
  Package,
  PawPrint,
  Plus,
  RefreshCw,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

interface DashboardStats {
  services: number;
  packages: number;
  gallery: number;
  pages: number;
  testimonials: number;
  enquiries: number;
  publishedSections: number;
  draftSections: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    services: 0,
    packages: 0,
    gallery: 0,
    pages: 0,
    testimonials: 0,
    enquiries: 0,
    publishedSections: 0,
    draftSections: 0,
  });
  const [recentEnquiries, setRecentEnquiries] = useState<
    Array<{
      id: string;
      customer_name: string;
      mobile_number: string;
      interested_service: string;
      status: string;
      created_at: string;
    }>
  >([]);
  const [recentMedia, setRecentMedia] = useState<
    Array<{ id: string; public_id: string; secure_url: string; created_at: string }>
  >([]);
  const [activities, setActivities] = useState<
    Array<{
      id: string;
      admin_email: string;
      action: string;
      entity_type: string;
      created_at: string;
    }>
  >([]);
  const [dbStatus, setDbStatus] = useState<"checking" | "connected" | "error">(
    "checking"
  );
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const [
        svcRes,
        pkgRes,
        galRes,
        pgRes,
        testRes,
        enqRes,
        pubSecRes,
        draftSecRes,
        recEnqRes,
        recMediaRes,
        actRes,
      ] = await Promise.all([
        supabase.from("services").select("id", { count: "exact", head: true }),
        supabase.from("packages").select("id", { count: "exact", head: true }),
        supabase.from("gallery_items").select("id", { count: "exact", head: true }),
        supabase.from("pages").select("id", { count: "exact", head: true }),
        supabase.from("testimonials").select("id", { count: "exact", head: true }),
        supabase.from("enquiries").select("id", { count: "exact", head: true }),
        supabase
          .from("page_sections")
          .select("id", { count: "exact", head: true })
          .eq("is_published", true)
          .eq("is_draft", false),
        supabase
          .from("page_sections")
          .select("id", { count: "exact", head: true })
          .eq("is_draft", true),
        supabase
          .from("enquiries")
          .select("id, customer_name, mobile_number, interested_service, status, created_at")
          .order("created_at", { ascending: false })
          .limit(5),
        supabase
          .from("media_assets")
          .select("id, public_id, secure_url, created_at")
          .order("created_at", { ascending: false })
          .limit(6),
        supabase
          .from("activity_logs")
          .select("id, admin_email, action, entity_type, created_at")
          .order("created_at", { ascending: false })
          .limit(6),
      ]);

      if (svcRes.error) {
        setDbStatus("error");
      } else {
        setDbStatus("connected");
      }

      setStats({
        services: svcRes.count || 0,
        packages: pkgRes.count || 0,
        gallery: galRes.count || 0,
        pages: pgRes.count || 0,
        testimonials: testRes.count || 0,
        enquiries: enqRes.count || 0,
        publishedSections: pubSecRes.count || 0,
        draftSections: draftSecRes.count || 0,
      });

      setRecentEnquiries(recEnqRes.data || []);
      setRecentMedia(recMediaRes.data || []);
      setActivities(actRes.data || []);
    } catch {
      setDbStatus("error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const statCards = [
    { label: "Total Services", value: stats.services, icon: PawPrint, href: "/admin/services" },
    { label: "Total Packages", value: stats.packages, icon: Package, href: "/admin/packages" },
    { label: "Gallery Items", value: stats.gallery, icon: ImageIcon, href: "/admin/gallery" },
    { label: "Website Pages", value: stats.pages, icon: FileText, href: "/admin/pages" },
    { label: "Testimonials", value: stats.testimonials, icon: MessageSquareQuote, href: "/admin/testimonials" },
    { label: "Total Enquiries", value: stats.enquiries, icon: Inbox, href: "/admin/enquiries" },
    { label: "Published Sections", value: stats.publishedSections, icon: CheckCircle2, href: "/admin/pages" },
    { label: "Draft Sections", value: stats.draftSections, icon: Activity, href: "/admin/pages" },
  ];

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "na3x887f";

  return (
    <AdminShell
      title="Dashboard Overview"
      subtitle="Live Supabase PostgreSQL & Cloudinary CMS status"
    >
      <div className="space-y-6">
        {/* Connection Status & Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-[#E5DEC9] rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E9F3E6] text-[#1E4620] flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#4A554A]">Supabase DB</p>
                <p className="text-sm font-extrabold text-[#163018]">
                  {dbStatus === "connected"
                    ? "Connected & Realtime"
                    : dbStatus === "checking"
                    ? "Checking..."
                    : "Run SQL Migrations"}
                </p>
              </div>
            </div>
            <span
              className={`w-3 h-3 rounded-full ${
                dbStatus === "connected"
                  ? "bg-emerald-500"
                  : dbStatus === "checking"
                  ? "bg-amber-400"
                  : "bg-red-500"
              }`}
            />
          </div>

          <div className="bg-white border border-[#E5DEC9] rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F9F0D8] text-[#8B6914] flex items-center justify-center">
                <Cloud className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#4A554A]">Cloudinary</p>
                <p className="text-sm font-extrabold text-[#163018]">
                  Cloud: {cloudName}
                </p>
              </div>
            </div>
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
          </div>

          <div className="bg-[#1E4620] text-white rounded-2xl p-4 flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] text-[#D4AF37] font-bold">Quick Actions</p>
              <div className="flex flex-wrap gap-2 mt-1.5">
                <Link
                  href="/admin/services"
                  className="inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 text-[11px] font-bold px-2.5 py-1 rounded-full"
                >
                  <Plus className="w-3 h-3" /> Service
                </Link>
                <Link
                  href="/admin/gallery"
                  className="inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 text-[11px] font-bold px-2.5 py-1 rounded-full"
                >
                  <Plus className="w-3 h-3" /> Gallery
                </Link>
                <Link
                  href="/admin/pages"
                  className="inline-flex items-center gap-1 bg-[#D4AF37] text-[#163018] text-[11px] font-bold px-2.5 py-1 rounded-full"
                >
                  <Plus className="w-3 h-3" /> Section
                </Link>
              </div>
            </div>
            <button
              onClick={loadDashboard}
              disabled={loading}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
              title="Refresh Stats"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* 8 Real Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                href={card.href}
                className="bg-white border border-[#E5DEC9] hover:border-[#1E4620] rounded-2xl p-4 shadow-2xs transition flex items-center justify-between"
              >
                <div>
                  <p className="text-[11px] font-semibold text-[#4A554A]">
                    {card.label}
                  </p>
                  <p className="text-2xl font-extrabold text-[#163018] mt-0.5">
                    {loading ? "…" : card.value}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#F9F6EE] text-[#1E4620] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Recent Enquiries + Latest Media */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
                Recent Enquiries
              </h2>
              <Link
                href="/admin/enquiries"
                className="text-xs font-bold text-[#1E4620] hover:underline"
              >
                View All →
              </Link>
            </div>
            {recentEnquiries.length === 0 ? (
              <p className="text-xs text-[#4A554A] py-6 text-center">
                No enquiries recorded yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#EFE8D8] text-[#4A554A]">
                      <th className="py-2 pr-2">Customer</th>
                      <th className="py-2 pr-2">Mobile</th>
                      <th className="py-2 pr-2">Service</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentEnquiries.map((e) => (
                      <tr key={e.id} className="border-b border-[#F7F3EA]">
                        <td className="py-2.5 pr-2 font-bold text-[#163018]">
                          {e.customer_name}
                        </td>
                        <td className="py-2.5 pr-2">{e.mobile_number}</td>
                        <td className="py-2.5 pr-2 truncate max-w-[140px]">
                          {e.interested_service}
                        </td>
                        <td className="py-2.5">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F7F1E1] text-[#8B6914]">
                            {e.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
                Latest Uploaded Media
              </h2>
              <Link
                href="/admin/media"
                className="text-xs font-bold text-[#1E4620] hover:underline"
              >
                Media Library →
              </Link>
            </div>
            {recentMedia.length === 0 ? (
              <p className="text-xs text-[#4A554A] py-6 text-center">
                No Cloudinary assets uploaded yet.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {recentMedia.map((m) => (
                  <img
                    key={m.id}
                    src={m.secure_url}
                    alt={m.public_id}
                    className="w-full aspect-square object-cover rounded-xl border border-[#E5DEC9]"
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Admin Activity Logs */}
        <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5">
          <h2 className="font-serif-heading text-lg font-extrabold text-[#163018] mb-3">
            Recent Admin Activity
          </h2>
          {activities.length === 0 ? (
            <p className="text-xs text-[#4A554A]">
              Admin actions (service edits, uploads, section updates) will appear
              here.
            </p>
          ) : (
            <div className="space-y-2">
              {activities.map((a) => (
                <div
                  key={a.id}
                  className="flex flex-wrap items-center justify-between gap-2 text-xs bg-[#F9F6EE] px-3.5 py-2 rounded-xl border border-[#EFE8D8]"
                >
                  <span>
                    <strong className="text-[#1E4620]">{a.action}</strong> on{" "}
                    <span className="font-semibold">{a.entity_type}</span> by{" "}
                    {a.admin_email || "Admin"}
                  </span>
                  <span className="text-[11px] text-[#4A554A]">
                    {new Date(a.created_at).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
