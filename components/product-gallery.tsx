"use client";

import { useState } from "react";
import { Bezel } from "@/components/ui/bezel";
import { Lens } from "@/components/ui/lens";
import { ProductImage } from "@/components/ui/product-image";
import { ArrowIcon } from "@/components/icons";

// Interactive PDP gallery: crossfading main image inside the double-bezel,
// prev/next arrows, clickable thumbnails and left/right keyboard support.
export function ProductGallery({
  images,
  alt,
  brand,
}: {
  images: string[];
  alt: string;
  brand?: string;
}) {
  const [active, setActive] = useState(0);
  const count = images.length;
  const go = (next: number) => setActive((next + count) % count);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${alt} — image gallery`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (count < 2) return;
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(active - 1);
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(active + 1);
        }
      }}
      className="rounded-[30px] outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <div className="relative">
        <Bezel ratio="1">
          {/* Hover to magnify — the lens tracks the cursor over the active image */}
          <Lens className="absolute inset-0 cursor-zoom-in" lensSize={220} zoomFactor={1.7}>
            {images.map((src, i) => (
              <div
                key={src}
                className="absolute inset-0 transition-opacity duration-500 ease-brand"
                style={{ opacity: i === active ? 1 : 0 }}
                aria-hidden={i !== active}
              >
                <ProductImage
                  src={src}
                  alt={i === active ? alt : ""}
                  label={brand}
                  priority={i === 0}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </div>
            ))}
          </Lens>
        </Bezel>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous image"
              className="absolute left-5 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[var(--hairline)] bg-white/70 text-ink shadow-sm backdrop-blur transition-[transform,background-color] duration-500 ease-brand hover:bg-white active:scale-[0.94]"
            >
              <span className="rotate-180">
                <ArrowIcon />
              </span>
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next image"
              className="absolute right-5 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[var(--hairline)] bg-white/70 text-ink shadow-sm backdrop-blur transition-[transform,background-color] duration-500 ease-brand hover:bg-white active:scale-[0.94]"
            >
              <ArrowIcon />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-3.5 flex flex-wrap gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1} of ${count}`}
              aria-current={i === active}
              className={`relative h-[78px] w-[78px] cursor-pointer overflow-hidden rounded-[14px] border bg-paper-2 transition-[opacity,border-color] duration-300 ease-brand ${
                i === active
                  ? "border-ink opacity-100"
                  : "border-[var(--hairline)] opacity-60 hover:opacity-100"
              }`}
            >
              <ProductImage src={src} alt="" label={brand} sizes="78px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
