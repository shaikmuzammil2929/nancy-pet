"use client";

import React, { useEffect, useRef, useState } from "react";

type AnimationVariant = "fade-up" | "fade-left" | "fade-right" | "zoom-in";

interface RevealOnScrollProps {
  children: React.ReactNode;
  variant?: AnimationVariant;
  delayMs?: number;
  className?: string;
}

export default function RevealOnScroll({
  children,
  variant = "fade-up",
  delayMs = 0,
  className = "",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass = {
    "fade-up": "opacity-0 translate-y-8 scale-[0.98]",
    "fade-left": "opacity-0 -translate-x-8",
    "fade-right": "opacity-0 translate-x-8",
    "zoom-in": "opacity-0 scale-90",
  }[variant];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? "opacity-100 translate-y-0 translate-x-0 scale-100" : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}
