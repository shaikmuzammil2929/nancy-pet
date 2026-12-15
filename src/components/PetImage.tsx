"use client";

import React, { useState } from "react";

const FALLBACK_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23EFE6D2'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%231E4620' font-family='Georgia, serif' font-size='20' font-weight='bold'%3ENancy Pet Grooming%3C/text%3E%3C/svg%3E";

interface PetImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallbackSrc?: string;
  alt: string;
}

export default function PetImage({
  src,
  fallbackSrc,
  alt,
  className,
  ...props
}: PetImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [triedFallback, setTriedFallback] = useState(false);

  React.useEffect(() => {
    setImgSrc(src);
    setTriedFallback(false);
  }, [src]);

  return (
    <img
      src={imgSrc || FALLBACK_SVG}
      alt={alt}
      className={className}
      onError={() => {
        if (!triedFallback && fallbackSrc && imgSrc !== fallbackSrc) {
          setTriedFallback(true);
          setImgSrc(fallbackSrc);
        } else if (imgSrc !== FALLBACK_SVG) {
          setImgSrc(FALLBACK_SVG);
        }
      }}
      {...props}
    />
  );
}
