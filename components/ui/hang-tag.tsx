"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// Section marker styled as a gear hang tag: clipped card stock with a punched
// eyelet (a real hole via mask, so any background shows through) and a thread.
// Swings in once around the eyelet on enter — transform/opacity only.
// `dark` is a solid cream tag for the ink/olive hero & promo panels.

const EYELET_X = 14; // px from the tag's left edge — also the swing pivot

const shape = {
  clipPath:
    "polygon(7px 0, 100% 0, 100% 100%, 7px 100%, 0 calc(100% - 7px), 0 7px)",
  mask: `radial-gradient(circle 3.5px at ${EYELET_X}px 50%, transparent 3px, #000 3.5px)`,
  WebkitMask: `radial-gradient(circle 3.5px at ${EYELET_X}px 50%, transparent 3px, #000 3.5px)`,
};

export function HangTag({
  code,
  children,
  tone = "light",
  swing = true,
  className = "",
}: {
  code: string;
  children: ReactNode;
  tone?: "light" | "dark";
  swing?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const animate = swing && !reduce;
  const dark = tone === "dark";

  const face = (
    <span
      className="inline-flex items-center gap-2.5 bg-cream py-[7px] pl-[26px] pr-3.5 leading-none text-ink"
      style={{ clipPath: shape.clipPath }}
    >
      <span className="font-display text-[11px] font-semibold tabular-nums tracking-[0.04em]">
        {code}
      </span>
      <span aria-hidden className="h-3 w-px bg-ink/20" />
      <span
        className={[
          "text-[10px] font-semibold uppercase tracking-tag",
          dark ? "text-ink-soft" : "text-muted",
        ].join(" ")}
      >
        {children}
      </span>
    </span>
  );

  return (
    <motion.span
      className={["relative inline-flex", className].join(" ")}
      style={{ transformOrigin: `${EYELET_X}px 50%` }}
      initial={animate ? { rotate: -8, opacity: 0 } : false}
      whileInView={animate ? { rotate: [-8, 3, 0], opacity: 1 } : undefined}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.1, ease: [0.32, 0.72, 0, 1], times: [0, 0.55, 1] }}
    >
      {/* thread — ends exactly at the eyelet */}
      <svg
        aria-hidden
        width="26"
        height="22"
        viewBox="0 0 26 22"
        fill="none"
        className={[
          "pointer-events-none absolute bottom-1/2 z-[1]",
          dark ? "text-cream/45" : "text-ink/30",
        ].join(" ")}
        style={{ left: EYELET_X - 24 }}
      >
        <path d="M24 22C19 13 8 13 1 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>

      {/* tag body — light tone gets a 1px edge from an outer clipped layer */}
      <span
        className={dark ? "inline-flex" : "inline-flex bg-ink/20 p-px"}
        style={shape}
      >
        {face}
      </span>

      {/* eyelet reinforcement ring */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 h-[9px] w-[9px] -translate-y-1/2 rounded-full border border-ink/25"
        style={{ left: EYELET_X - 4.5 }}
      />
    </motion.span>
  );
}
