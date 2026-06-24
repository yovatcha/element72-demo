import type { CSSProperties, ReactNode } from "react";

// Double-bezel frame: outer shell + inner core. `dark` for the olive/ink panels.
// `ratio` sets the inner aspect-ratio (e.g. "4 / 5", "1").
export function Bezel({
  children,
  dark = false,
  ratio,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  dark?: boolean;
  ratio?: string;
  className?: string;
  innerClassName?: string;
}) {
  const innerStyle: CSSProperties | undefined = ratio
    ? { aspectRatio: ratio }
    : undefined;
  return (
    <div className={`bezel ${dark ? "bezel-dark" : ""} ${className}`}>
      <div className={`bezel-inner ${innerClassName}`} style={innerStyle}>
        {children}
      </div>
    </div>
  );
}
