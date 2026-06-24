import type { ReactNode } from "react";

// Small pill tag: 10px, uppercase, wide tracking. `onDark` for use on the
// olive/ink hero & promo panels.
export function Eyebrow({
  children,
  onDark = false,
  className = "",
}: {
  children: ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full px-3.5 py-[7px]",
        "text-[10px] font-semibold uppercase tracking-[0.24em]",
        onDark
          ? "text-cream/70 border border-cream/20 bg-cream/[0.04]"
          : "text-muted border border-[var(--hairline)] bg-white/40",
        className,
      ].join(" ")}
    >
      <span className="h-[5px] w-[5px] rounded-full bg-rust" />
      {children}
    </span>
  );
}
