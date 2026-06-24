"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/icons";

export type BannerSlide = {
  src: string;
  alt: string;
  href: string;
};

const EASE = [0.32, 0.72, 0, 1] as const;
const AUTOPLAY_MS = 5500;

// Direction-aware crossfade — animates only transform / opacity / filter,
// per the design rule (never layout props).
const variants = {
  enter: (dir: number) => ({
    opacity: 0,
    scale: 1.05,
    x: dir > 0 ? "6%" : "-6%",
    filter: "blur(10px)",
  }),
  center: { opacity: 1, scale: 1, x: 0, filter: "blur(0px)" },
  exit: (dir: number) => ({
    opacity: 0,
    scale: 1.02,
    x: dir > 0 ? "-6%" : "6%",
    filter: "blur(10px)",
  }),
};

export function BannerCarousel({ slides }: { slides: BannerSlide[] }) {
  const count = slides.length;
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const reduceRef = useRef(false);

  const paginate = useCallback(
    (step: number) => setState(([i]) => [(i + step + count) % count, step]),
    [count],
  );
  const goTo = useCallback(
    (n: number) => setState(([i]) => [n, n > i ? 1 : -1]),
    [],
  );

  useEffect(() => {
    reduceRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  // Autoplay — re-arms whenever the slide changes, pauses on hover / focus.
  useEffect(() => {
    if (paused || count < 2 || reduceRef.current) return;
    const t = setTimeout(() => paginate(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, count, paginate]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured promotions"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Double-bezel frame (signature component) */}
      <div className="bezel !rounded-[24px] !p-2.5">
        <div className="bezel-inner aspect-[1921/801] !rounded-[16px]">
          <AnimatePresence initial={false} custom={dir} mode="sync">
            <motion.div
              key={index}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.9,
                ease: EASE,
                opacity: { duration: 0.6, ease: EASE },
              }}
              className="absolute inset-0"
            >
              <Link
                href={slides[index].href}
                aria-label={slides[index].alt}
                className="group block h-full w-full"
              >
                <Image
                  src={slides[index].src}
                  alt={slides[index].alt}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1232px"
                  className="object-cover transition-transform duration-[1200ms] ease-brand group-hover:scale-[1.03]"
                />
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Edge vignette for control legibility on any image */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                "linear-gradient(90deg,rgba(20,18,14,.22),transparent 14%,transparent 86%,rgba(20,18,14,.22)),linear-gradient(0deg,rgba(20,18,14,.3),transparent 26%)",
            }}
          />

          {/* Prev / Next — glass pills, thin arrow */}
          <div className="absolute inset-y-0 left-0 right-0 z-[2] flex items-center justify-between px-3 sm:px-5">
            <CarouselButton
              label="Previous slide"
              onClick={() => paginate(-1)}
              flip
            />
            <CarouselButton label="Next slide" onClick={() => paginate(1)} />
          </div>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 z-[2] flex -translate-x-1/2 items-center gap-2 rounded-full border border-cream/20 bg-ink/30 px-3 py-2 backdrop-blur-md sm:bottom-5">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-500 ease-brand ${
                  i === index
                    ? "w-6 bg-cream"
                    : "w-1.5 bg-cream/45 hover:bg-cream/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CarouselButton({
  label,
  onClick,
  flip = false,
}: {
  label: string;
  onClick: () => void;
  flip?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="group/btn flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-ink/30 text-cream backdrop-blur-md transition-[transform,background-color,color] duration-500 ease-brand hover:bg-cream hover:text-ink active:scale-[0.94]"
    >
      <ArrowIcon
        className={`transition-transform duration-500 ease-brand ${
          flip
            ? "rotate-180 group-hover/btn:-translate-x-[3px]"
            : "group-hover/btn:translate-x-[3px]"
        }`}
      />
    </button>
  );
}
