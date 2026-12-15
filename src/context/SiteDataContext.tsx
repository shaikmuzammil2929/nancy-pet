"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_SITE_DATA,
  EnquiryItem,
  SiteData,
} from "@/lib/siteData";

const STORAGE_KEY = "nancy_pet_grooming_data_v1";

interface SiteDataContextValue {
  data: SiteData;
  isHydrated: boolean;
  updateData: (updater: (prev: SiteData) => SiteData) => void;
  addEnquiry: (enquiry: Omit<EnquiryItem, "id" | "createdAt" | "status">) => void;
  resetToDefaults: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SiteData>;
        const cleanUrl = (url: string | undefined, fallback: string) =>
          !url || url.includes("pollinations.ai") ? fallback : url;

        const mergedServices = (parsed.services || DEFAULT_SITE_DATA.services).map(
          (srv) => {
            const def = DEFAULT_SITE_DATA.services.find((d) => d.id === srv.id);
            return {
              ...srv,
              image: cleanUrl(srv.image, def?.image || DEFAULT_SITE_DATA.services[0].image),
              fallbackImage: def?.fallbackImage || srv.fallbackImage,
              iconType: def?.iconType || srv.iconType,
            };
          }
        );

        const mergedGallery = (parsed.gallery || DEFAULT_SITE_DATA.gallery).map(
          (gal) => {
            const def = DEFAULT_SITE_DATA.gallery.find((d) => d.id === gal.id);
            return {
              ...gal,
              url: cleanUrl(gal.url, def?.url || DEFAULT_SITE_DATA.gallery[0].url),
              beforeUrl: gal.beforeUrl
                ? cleanUrl(gal.beforeUrl, def?.beforeUrl || gal.url)
                : undefined,
              afterUrl: gal.afterUrl
                ? cleanUrl(gal.afterUrl, def?.afterUrl || gal.url)
                : undefined,
            };
          }
        );

        setData({
          ...DEFAULT_SITE_DATA,
          ...parsed,
          business: { ...DEFAULT_SITE_DATA.business, ...(parsed.business || {}) },
          banners: {
            ...DEFAULT_SITE_DATA.banners,
            ...(parsed.banners || {}),
            packageBgImage: DEFAULT_SITE_DATA.banners.packageBgImage,
            packageDogImage: cleanUrl(
              parsed.banners?.packageDogImage,
              DEFAULT_SITE_DATA.banners.packageDogImage
            ),
          },
          monthlyPackage: {
            ...DEFAULT_SITE_DATA.monthlyPackage,
            ...(parsed.monthlyPackage || {}),
          },
          about: {
            ...DEFAULT_SITE_DATA.about,
            ...(parsed.about || {}),
            image: cleanUrl(parsed.about?.image, DEFAULT_SITE_DATA.about.image),
          },
          doorstep: { ...DEFAULT_SITE_DATA.doorstep, ...(parsed.doorstep || {}) },
          services: mergedServices,
          gallery: mergedGallery,
        });
      }
    } catch {
      // Ignore storage errors and use defaults
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const updateData = (updater: (prev: SiteData) => SiteData) => {
    setData((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      return next;
    });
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
    updateData((prev) => ({
      ...prev,
      enquiries: [newItem, ...prev.enquiries],
    }));
  };

  const resetToDefaults = () => {
    setData(DEFAULT_SITE_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <SiteDataContext.Provider
      value={{ data, isHydrated, updateData, addEnquiry, resetToDefaults }}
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
