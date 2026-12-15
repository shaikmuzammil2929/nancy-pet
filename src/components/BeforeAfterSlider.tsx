"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PetImage from "@/components/PetImage";

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  title: string;
}

export default function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  title,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updatePositionFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, raw)));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        setDragging(true);
        (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        updatePositionFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        updatePositionFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden select-none touch-none cursor-ew-resize bg-[#EFE8D8]"
    >
      {/* AFTER IMAGE (Full Background) */}
      <PetImage
        src={afterUrl}
        alt={`${title} After`}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <span className="absolute top-2.5 right-2.5 z-10 bg-[#1E4620]/90 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm pointer-events-none">
        After
      </span>

      {/* BEFORE IMAGE (Clipped Left Layer) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <PetImage
          src={beforeUrl}
          alt={`${title} Before`}
          draggable={false}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-2.5 left-2.5 bg-black/75 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm">
          Before
        </span>
      </div>

      {/* VERTICAL DIVIDER LINE & CIRCULAR < > ARROW HANDLE */}
      <div
        className="absolute top-0 bottom-0 w-[2.5px] bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)] z-20 pointer-events-none"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#1E4620] shadow-lg border-2 border-[#D4AF37] flex items-center justify-center pointer-events-auto">
          <button
            type="button"
            aria-label="Slide to Before"
            onClick={(e) => {
              e.stopPropagation();
              setPosition((p) => (p < 20 ? 50 : 10));
            }}
            className="p-0.5 hover:text-[#B88B28] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 -mr-0.5" />
          </button>
          <button
            type="button"
            aria-label="Slide to After"
            onClick={(e) => {
              e.stopPropagation();
              setPosition((p) => (p > 80 ? 50 : 90));
            }}
            className="p-0.5 hover:text-[#B88B28] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 -ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
