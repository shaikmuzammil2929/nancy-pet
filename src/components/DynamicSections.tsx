"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import PetImage from "@/components/PetImage";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function DynamicSections({ pageSlug }: { pageSlug: string }) {
  const { dynamicSections } = useSiteData();
  const list = dynamicSections.filter((s) => s.page_slug === pageSlug);

  if (list.length === 0) return null;

  return (
    <div className="space-y-5 px-4 md:px-6 mt-6">
      {list.map((sec) => {
        const heading = String(sec.content.heading || sec.title);
        const description = String(sec.content.description || "");
        const buttonText = String(sec.content.buttonText || "");
        const buttonLink = String(sec.content.buttonLink || "/contact");
        const imageUrl = String(sec.content.imageUrl || "");

        return (
          <RevealOnScroll key={sec.id} variant="fade-up">
            <section className="bg-white border border-[#E5DEC9] rounded-2xl md:rounded-3xl p-5 md:p-7 shadow-xs">
              <div
                className={
                  imageUrl
                    ? "grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
                    : ""
                }
              >
                {imageUrl && (
                  <div className="md:col-span-5">
                    <PetImage
                      src={imageUrl}
                      alt={heading}
                      className="w-full h-52 object-cover rounded-2xl"
                    />
                  </div>
                )}
                <div className={imageUrl ? "md:col-span-7" : ""}>
                  <h2 className="font-serif-heading text-xl md:text-2xl font-extrabold text-[#163018]">
                    {heading}
                  </h2>
                  {description && (
                    <p className="text-xs md:text-sm text-[#3E4C3E] mt-2 leading-relaxed whitespace-pre-line">
                      {description}
                    </p>
                  )}
                  {buttonText && (
                    <Link
                      href={buttonLink}
                      className="mt-4 inline-flex items-center gap-1.5 bg-[#1E4620] hover:bg-[#163618] text-white text-xs font-bold px-4 py-2 rounded-full transition"
                    >
                      <span>{buttonText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </section>
          </RevealOnScroll>
        );
      })}
    </div>
  );
}
