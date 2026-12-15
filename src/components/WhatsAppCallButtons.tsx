"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { getCallUrl, getWhatsAppUrl } from "@/lib/siteData";

interface WhatsAppCallButtonsProps {
  whatsappMessage: string;
  whatsappLabel?: string;
  callLabel?: string;
  compact?: boolean;
  className?: string;
}

export default function WhatsAppCallButtons({
  whatsappMessage,
  whatsappLabel = "WhatsApp",
  callLabel = "Call Now",
  compact = false,
  className = "",
}: WhatsAppCallButtonsProps) {
  const { data } = useSiteData();
  const waHref = getWhatsAppUrl(data.business.whatsappNumber, whatsappMessage);
  const callHref = getCallUrl(data.business.phone);

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-1.5 bg-[#1E4620] hover:bg-[#163618] text-white font-bold rounded-full shadow-sm active:scale-95 transition ${
          compact ? "text-xs px-3.5 py-2" : "text-xs sm:text-sm px-4 py-2.5"
        }`}
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span>{whatsappLabel}</span>
      </a>

      <a
        href={callHref}
        className={`inline-flex items-center justify-center gap-1.5 bg-[#B88B28] hover:bg-[#9E751E] text-white font-bold rounded-full shadow-sm active:scale-95 transition ${
          compact ? "text-xs px-3.5 py-2" : "text-xs sm:text-sm px-4 py-2.5"
        }`}
      >
        <Phone className="w-4 h-4 shrink-0" />
        <span>{callLabel}</span>
      </a>
    </div>
  );
}
