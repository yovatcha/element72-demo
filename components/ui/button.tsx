import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/icons";

type Variant = "rust" | "ink" | "ghost";
type Size = "md" | "lg" | "block";

const variants: Record<Variant, string> = {
  rust: "bg-rust text-cream hover:bg-rust-deep",
  ink: "bg-ink text-cream hover:bg-black",
  ghost:
    "border border-[var(--hairline)] bg-white/30 hover:bg-ink hover:text-cream hover:border-ink",
};

// The inner circle that holds the nested arrow
const icBg: Record<Variant, string> = {
  rust: "bg-white/[0.18]",
  ink: "bg-white/[0.14]",
  ghost: "bg-ink/[0.06]",
};

const sizes: Record<Size, string> = {
  md: "text-sm px-6 py-3.5",
  lg: "text-[15px] pl-7 pr-[18px] py-4",
  block: "w-full justify-center text-sm px-6 py-4",
};

const ghostPad: Partial<Record<Size, string>> = {
  // ghost variant has its own border so uses slightly tighter padding
  md: "px-6 py-[13px]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
};

type AsButton = CommonProps & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
};

type AsLink = CommonProps & {
  href: string;
};

export type ButtonProps = AsButton | AsLink;

function classes(variant: Variant, size: Size, withArrow: boolean, extra?: string) {
  return [
    "motion-button group inline-flex items-center gap-3 rounded-full font-semibold",
    "transition-[transform,background-color,color,border-color] duration-500 ease-brand",
    "active:scale-[0.97] cursor-pointer",
    variant === "ghost" && size === "md" ? ghostPad.md : sizes[size],
    withArrow && size !== "block" ? "pr-4" : "",
    variants[variant],
    extra ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}

function Inner({
  children,
  variant,
  withArrow,
}: {
  children: ReactNode;
  variant: Variant;
  withArrow: boolean;
}) {
  return (
    <>
      {children}
      {withArrow && (
        <span
          className={`flex h-[34px] w-[34px] items-center justify-center rounded-full transition-transform duration-500 ease-brand group-hover:translate-x-[3px] group-hover:-translate-y-[2px] ${icBg[variant]}`}
        >
          <ArrowIcon />
        </span>
      )}
    </>
  );
}

export function Button(props: ButtonProps) {
  const {
    variant = "rust",
    size = "md",
    withArrow = false,
    children,
    className,
  } = props;

  const cls = classes(variant, size, withArrow, className);
  const inner = (
    <Inner variant={variant} withArrow={withArrow}>
      {children}
    </Inner>
  );

  if ("href" in props && props.href !== undefined) {
    return (
      <Link href={props.href} className={cls}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props["aria-label"]}
      className={cls}
    >
      {inner}
    </button>
  );
}
