// Ultra-light line icons — thin stroke, currentColor. Pure SVG, no deps.
// (Satisfies the "thin-stroke only, never thick stock icons" design rule.)
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  xmlns: "http://www.w3.org/2000/svg",
} as const;

export const ArrowIcon = (p: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 24 24" strokeWidth={1.6} {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const CartIcon = (p: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth={1.5} {...base} {...p}>
    <path d="M6 6h15l-1.5 9h-12L5 3H2" />
    <circle cx="9" cy="20" r="1.4" />
    <circle cx="18" cy="20" r="1.4" />
  </svg>
);

export const SearchIcon = (p: IconProps) => (
  <svg width="19" height="19" viewBox="0 0 24 24" strokeWidth={1.5} {...base} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </svg>
);

export const CloseIcon = (p: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 24 24" strokeWidth={1.6} {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const MenuIcon = (p: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 24 24" strokeWidth={1.6} {...base} {...p}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg width="40" height="40" viewBox="0 0 24 24" strokeWidth={2} {...base} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 24 24" strokeWidth={1.6} {...base} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronUpIcon = (p: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 24 24" strokeWidth={1.6} {...base} {...p}>
    <path d="m6 15 6-6 6 6" />
  </svg>
);

export const TruckIcon = (p: IconProps) => (
  <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth={1.5} {...base} {...p}>
    <path d="M1 5h14v11H1zM15 8h4l3 3v5h-7" />
    <circle cx="6" cy="18" r="1.6" />
    <circle cx="18" cy="18" r="1.6" />
  </svg>
);

export const ShieldIcon = (p: IconProps) => (
  <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth={1.5} {...base} {...p}>
    <path d="M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5z" />
  </svg>
);

export const LeafIcon = (p: IconProps) => (
  <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth={1.5} {...base} {...p}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15 5 18 3 20 3c0 3-1 11-9 17z" />
    <path d="M2 22c1.5-3 4-5 9-7" />
  </svg>
);

export const BagIcon = (p: IconProps) => (
  <svg width="48" height="48" viewBox="0 0 24 24" strokeWidth={1.2} {...base} {...p}>
    <path d="M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0" />
  </svg>
);

export const SlidersIcon = (p: IconProps) => (
  <svg width="17" height="17" viewBox="0 0 24 24" strokeWidth={1.6} {...base} {...p}>
    <path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h7M15 18h5" />
    <circle cx="16" cy="6" r="2" />
    <circle cx="8" cy="12" r="2" />
    <circle cx="13" cy="18" r="2" />
  </svg>
);
