"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon } from "@phosphor-icons/react";

// Large navigation variant of the gear hang tag (see hang-tag.tsx). Same
// construction: clipped cream card stock, a punched eyelet cut with a mask so
// the photo shows through, and a thread running into the eyelet. The thread and
// eyelet ring sit outside the clipped face, and the focus outline is on the Link
// itself, so neither gets clipped. Hover swings the tag once around the eyelet.

const EYELET_X = 18; // px from the face's left edge, also the swing pivot
const CORNER = 8; // px cut from the top-left and bottom-left corners

const eyeletMask = `radial-gradient(circle 4px at ${EYELET_X}px 50%, transparent 3.5px, #000 4px)`;
const faceShape = {
  clipPath: `polygon(${CORNER}px 0, 100% 0, 100% 100%, ${CORNER}px 100%, 0 calc(100% - ${CORNER}px), 0 ${CORNER}px)`,
  mask: eyeletMask,
  WebkitMask: eyeletMask,
};

export function GearTagLink({
  href,
  code,
  label,
  ariaLabel,
  className = "",
}: {
  href: string;
  code: string;
  label: string;
  ariaLabel?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <Link
      href={href}
      aria-label={ariaLabel ?? label}
      className={[
        "group pointer-events-auto relative inline-flex outline-offset-8 focus-visible:outline-2 focus-visible:outline-cream",
        className,
      ].join(" ")}
    >
      <motion.span
        className="relative inline-flex"
        style={{ transformOrigin: `${EYELET_X}px 50%` }}
        whileHover={reduce ? undefined : {
          rotate: [0, 4, -2.5, 0],
          transition: { duration: 0.9, ease: [0.32, 0.72, 0, 1] },
        }}
      >
        {/* thread: runs from the eyelet up and out to the left */}
        <svg
          aria-hidden
          width="28"
          height="22"
          viewBox="0 0 28 22"
          fill="none"
          className="pointer-events-none absolute bottom-1/2 z-[1] text-muted"
          style={{ left: EYELET_X - 26 }}
        >
          <path d="M26 22C21 15 11 13 2 1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>

        <span
          className="flex items-center gap-3 bg-cream py-2 pl-[26px] pr-1.5 text-ink md:py-2.5 md:pl-[28px] md:pr-2"
          style={faceShape}
        >
          <span className="flex flex-col items-start gap-1 text-left leading-none">
            <span className="font-display text-[8px] font-semibold uppercase tabular-nums tracking-tag text-muted md:text-[9px]">
              {code}
            </span>
            <span className="font-heading text-base font-semibold tracking-[-.01em] md:text-lg">
              {label}
            </span>
          </span>

          {/* button-in-button: arrow sits in its own circle, which nudges diagonally on hover */}
          <span aria-hidden className="grid shrink-0 place-items-center rounded-full bg-ink/5 p-[2px]">
            <span className="grid size-6 place-items-center rounded-full bg-ink text-cream">
              <ArrowRightIcon
                size={11}
                weight="light"
                className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-brand motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </span>
          </span>
        </span>

        {/* eyelet reinforcement ring */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 size-[9px] -translate-y-1/2 rounded-full border border-ink/25"
          style={{ left: EYELET_X - 4.5 }}
        />
      </motion.span>
    </Link>
  );
}
