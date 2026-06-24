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
  className = "object-cover",
}: {
  src?: string;
  alt: string;
  label?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-paper-3 to-sand p-5 text-center font-display text-[15px] font-semibold tracking-[0.02em] text-olive-deep">
        <span>{label || alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
