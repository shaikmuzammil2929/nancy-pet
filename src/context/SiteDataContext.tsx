"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  DEFAULT_SITE_DATA,
  EnquiryItem,
  GalleryItem,
  ServiceItem,
  SiteData,
} from "@/lib/siteData";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export interface DynamicSectionItem {
  id: string;
  page_slug: string;
  section_type: string;
  title: string;
  content: Record<string, unknown>;
  display_order: number;
}

interface SiteDataContextValue {
  data: SiteData;
  dynamicSections: DynamicSectionItem[];
  isHydrated: boolean;
  updateData: (updater: (prev: SiteData) => SiteData) => void;
  addEnquiry: (enquiry: Omit<EnquiryItem, "id" | "createdAt" | "status">) => void;
  refreshFromSupabase: () => Promise<void>;
  resetToDefaults: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [dynamicSections, setDynamicSections] = useState<DynamicSectionItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  const refreshFromSupabase = useCallback(async () => {
    try {
      const supabase = createSupabaseBrowserClient();

      const [
        settingsRes,
        catsRes,
        servicesRes,
        pkgsRes,
        galRes,
        testRes,
        doorSrvRes,
        doorBenRes,
        stepsRes,
        areasRes,
        faqsRes,
        sectionsRes,
      ] = await Promise.all([
        supabase.from("site_settings").select("key, value"),
        supabase
          .from("service_categories")
          .select("*")
          .eq("is_active", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("services")
          .select("*")
          .eq("is_active", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("packages")
          .select("*, package_features(*)")
          .eq("is_available", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("gallery_items")
          .select("*")
          .eq("is_published", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("testimonials")
          .select("*")
          .eq("is_published", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("doorstep_services")
          .select("title")
          .eq("is_active", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("doorstep_benefits")
          .select("title, description")
          .eq("is_active", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("booking_steps")
          .select("step_number, title, description")
          .eq("is_active", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("coverage_areas")
          .select("area_name")
          .eq("is_active", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("faqs")
          .select("question, answer")
          .eq("is_published", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("page_sections")
          .select("id, section_type, title, content, display_order, pages!inner(slug)")
          .eq("is_published", true)
          .eq("is_draft", false)
          .order("display_order", { ascending: true }),
      ]);

      setData((prev) => {
        const next: SiteData = { ...prev };

        // 1. site_settings
        if (settingsRes.data && settingsRes.data.length > 0) {
          settingsRes.data.forEach((row) => {
            if (row.key === "business" && row.value) {
              next.business = { ...prev.business, ...row.value };
            }
            if (row.key === "banners" && row.value) {
              next.banners = { ...prev.banners, ...row.value };
            }
            if (row.key === "about" && row.value) {
              next.about = { ...prev.about, ...row.value };
            }
            if (row.key === "doorstep" && row.value) {
              next.doorstep = { ...prev.doorstep, ...row.value };
            }
          });
        }

        // 2. categories
        if (catsRes.data && catsRes.data.length > 0) {
          next.categories = catsRes.data.map((c) => ({
            id: c.slug,
            label: c.label,
            description: c.description,
            price: c.price,
            serviceId: c.service_slug || c.slug,
          }));
        }

        // 3. services
        if (servicesRes.data && servicesRes.data.length > 0) {
          next.services = servicesRes.data.map((s) => ({
            id: s.slug || s.id,
            title: s.title,
            shortTitle: s.short_title || s.title,
            category: s.category as ServiceItem["category"],
            description: s.short_description,
            fullDescription: s.full_description,
            price: s.price,
            duration: s.duration,
            image: s.image_url,
            fallbackImage: s.fallback_image_url || undefined,
            iconType: s.icon_type || undefined,
            featuredInGrid: Boolean(s.featured_in_grid),
            gridOrder: s.grid_order ?? 99,
          }));
        }

        // 4. monthlyPackage
        if (pkgsRes.data && pkgsRes.data.length > 0) {
          const pkg = pkgsRes.data[0];
          const feats = (pkg.package_features || []) as Array<{
            group_title: string;
            group_subtitle: string;
            feature_text: string;
            display_order: number;
          }>;
          feats.sort((a, b) => a.display_order - b.display_order);
          const w1 = feats.filter((f) => f.group_title.includes("1st"));
          const w2 = feats.filter((f) => f.group_title.includes("2nd"));

          next.monthlyPackage = {
            id: pkg.slug || pkg.id,
            brandTitle: pkg.brand_title || "NANCY PET GROOMING",
            title: pkg.title,
            price: pkg.price,
            period: pkg.period,
            tagline: pkg.tagline,
            week1And3Title: w1[0]?.group_title || "1st & 3rd Week",
            week1And3Subtitle: w1[0]?.group_subtitle || "Spa Bath",
            week1And3Items:
              w1.length > 0
                ? w1.map((f) => f.feature_text)
                : prev.monthlyPackage.week1And3Items,
            week2And4Title: w2[0]?.group_title || "2nd & 4th Week",
            week2And4Subtitle: w2[0]?.group_subtitle || "Best Service",
            week2And4Items:
              w2.length > 0
                ? w2.map((f) => f.feature_text)
                : prev.monthlyPackage.week2And4Items,
          };
        }

        // 5. gallery
        if (galRes.data && galRes.data.length > 0) {
          next.gallery = galRes.data.map((g) => ({
            id: g.id,
            title: g.title,
            category: g.category as GalleryItem["category"],
            type: (g.media_type === "video" ? "video" : "image") as GalleryItem["type"],
            url: g.url,
            beforeUrl: g.before_url || undefined,
            afterUrl: g.after_url || undefined,
            caption: g.caption,
          }));
        }

        // 6. testimonials
        if (testRes.data && testRes.data.length > 0) {
          next.testimonials = testRes.data.map((t) => ({
            id: t.id,
            name: t.customer_name,
            petName: t.pet_breed ? `${t.pet_name} (${t.pet_breed})` : t.pet_name,
            rating: t.rating,
            text: t.review_text,
            service: t.related_service,
          }));
        }

        // 7. doorstep lists
        if (doorBenRes.data && doorBenRes.data.length > 0) {
          next.doorstep.benefits = doorBenRes.data.map((b) => ({
            title: b.title,
            desc: b.description,
          }));
        }
        if (stepsRes.data && stepsRes.data.length > 0) {
          next.doorstep.processSteps = stepsRes.data.map((s) => ({
            step: s.step_number,
            title: s.title,
            desc: s.description,
          }));
        }
        if (areasRes.data && areasRes.data.length > 0) {
          next.doorstep.coverageAreas = areasRes.data.map((a) => a.area_name);
        }
        if (faqsRes.data && faqsRes.data.length > 0) {
          next.doorstep.faqs = faqsRes.data.map((f) => ({
            q: f.question,
            a: f.answer,
          }));
        }
        void doorSrvRes;

        return next;
      });

      if (sectionsRes.data) {
        const mapped = sectionsRes.data.map((row) => {
          const pageObj = row.pages as unknown as { slug: string } | Array<{ slug: string }>;
          const slug = Array.isArray(pageObj) ? pageObj[0]?.slug : pageObj?.slug;
          return {
            id: row.id,
            page_slug: slug || "home",
            section_type: row.section_type,
            title: row.title,
            content: (row.content || {}) as Record<string, unknown>,
            display_order: row.display_order,
          };
        });
        setDynamicSections(mapped);
      }
    } catch {
      // Fallback gracefully to DEFAULT_SITE_DATA if Supabase tables aren't seeded yet
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    refreshFromSupabase();

    // Subscribe to Supabase Realtime for instant CMS synchronization
    try {
      const supabase = createSupabaseBrowserClient();
      const channel = supabase
        .channel("nancy-cms-realtime")
        .on(
          "postgres_changes",
          { event: "*", schema: "public" },
          () => {
            refreshFromSupabase();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    } catch {
      return undefined;
    }
  }, [refreshFromSupabase]);

  const updateData = (updater: (prev: SiteData) => SiteData) => {
    setData((prev) => updater(prev));
  };

  const addEnquiry = (
    enquiry: Omit<EnquiryItem, "id" | "createdAt" | "status">
  ) => {
    const newItem: EnquiryItem = {
      ...enquiry,
      id: `enq-${Date.now()}`,
      createdAt: new Date().toLocaleString("en-IN"),
      status: "New",
    };
    setData((prev) => ({
      ...prev,
      enquiries: [newItem, ...prev.enquiries],
    }));
  };

  const resetToDefaults = () => {
    setData(DEFAULT_SITE_DATA);
  };

  return (
    <SiteDataContext.Provider
      value={{
        data,
        dynamicSections,
        isHydrated,
        updateData,
        addEnquiry,
        refreshFromSupabase,
        resetToDefaults,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error("useSiteData must be used inside SiteDataProvider");
  }
  return ctx;
}
