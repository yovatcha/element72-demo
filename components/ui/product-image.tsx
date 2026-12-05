"use client";

import Image from "next/image";
import { useState } from "react";

// next/image with a styled fallback on load error (the Element72 CDN can 404).
// Must be rendered inside a positioned, sized parent (uses `fill`).
export function ProductImage({
  src,
  alt,
  label,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  showPlaceholder = true,
  className = "object-cover",
}: {
  src?: string;
  alt: string;
  label?: string;
  sizes?: string;
  priority?: boolean;
  showPlaceholder?: boolean;
  className?: string;
}) {
  const [erroredSrc, setErroredSrc] = useState<string>();
  const [loadedSrc, setLoadedSrc] = useState<string>();

  if (!src || erroredSrc === src) {
    if (!showPlaceholder) return null;

    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-paper-3 to-sand p-5 text-center font-display text-[15px] font-semibold tracking-[0.02em] text-olive-deep">
        <span>{label || alt}</span>
      </div>
    );
  }

  return (
    <>
    {showPlaceholder && loadedSrc !== src && <div className="loading-surface absolute inset-0" aria-hidden="true" data-image-loading />}
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setErroredSrc(src)}
      onLoad={() => setLoadedSrc(src)}
      className={`${className} transition-[opacity,transform] duration-500 ${loadedSrc === src ? "opacity-100" : "opacity-0"}`}
    />
    </>
  );
}
