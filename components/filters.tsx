"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { SlidersIcon } from "@/components/icons";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// Single source of truth for filter state — lives in the URL searchParams so
// the listing stays shareable and server-rendered. Shared by the desktop rail,
// the mobile category chips and the mobile filter sheet.
function useFilterParams() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function push(next: URLSearchParams) {
    const qs = next.toString();
    router.push(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  function setCategory(c: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (c === "All") next.delete("cat");
    else next.set("cat", c);
    push(next);
  }

  function toggleBrand(b: string) {
    const next = new URLSearchParams(searchParams.toString());
    const current = next.getAll("brand");
    next.delete("brand");
    const updated = current.includes(b)
      ? current.filter((x) => x !== b)
      : [...current, b];
    updated.forEach((x) => next.append("brand", x));
    push(next);
  }

  function clearBrands() {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("brand");
    push(next);
  }

  return { setCategory, toggleBrand, clearBrands };
}

/* ----------------------------- shared option rows ----------------------------- */

function CategoryRow({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full cursor-pointer items-center gap-[11px] py-2 text-left text-[14.5px] transition-colors duration-300",
        active ? "text-ink" : "text-ink-soft hover:text-ink",
      )}
    >
      <span
        className={cn(
          "relative h-[18px] w-[18px] rounded-full border-[1.5px] transition-all duration-300 ease-brand",
          active ? "border-rust" : "border-[var(--hairline)]",
        )}
      >
        {active && <span className="absolute inset-[4px] rounded-full bg-rust" />}
      </span>
      {label}
    </button>
  );
}

function BrandRow({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full cursor-pointer items-center gap-[11px] py-2 text-left text-[14.5px] transition-colors duration-300",
        active ? "text-ink" : "text-ink-soft hover:text-ink",
      )}
    >
      <span
        className={cn(
          "flex h-[18px] w-[18px] items-center justify-center rounded-md border-[1.5px] transition-all duration-300 ease-brand",
          active ? "border-rust bg-rust" : "border-[var(--hairline)]",
        )}
      >
        {active && (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3}>
            <path d="M20 6 9 17l-5-5" />
          </svg>
        )}
      </span>
      {label}
    </button>
  );
}

/* ------------------------------- desktop rail -------------------------------- */

// Sticky sidebar — desktop only. Mobile uses <CategoryChips/> + <FilterSheet/>.
export function Filters({
  cat,
  brands,
  categories,
  allBrands,
}: {
  cat: string;
  brands: string[];
  categories: string[];
  allBrands: string[];
}) {
  const { setCategory, toggleBrand } = useFilterParams();

  return (
    <aside className="hidden lg:sticky lg:top-[110px] lg:flex lg:flex-col lg:gap-y-8">
      <div className="min-w-[160px]">
        <h4 className="mb-4 text-xs uppercase tracking-label text-muted">Category</h4>
        {categories.map((c) => (
          <CategoryRow key={c} label={c} active={cat === c} onClick={() => setCategory(c)} />
        ))}
      </div>

      <div className="min-w-[160px]">
        <h4 className="mb-4 text-xs uppercase tracking-label text-muted">Brand</h4>
        {allBrands.map((b) => (
          <BrandRow
            key={b}
            label={b}
            active={brands.includes(b)}
            onClick={() => toggleBrand(b)}
          />
        ))}
      </div>
    </aside>
  );
}

/* ----------------------------- mobile: chips --------------------------------- */

// Horizontal scroll chip rail for category — the most common mobile action.
// Bleeds to the screen edges (`-mx-6 px-6` cancels the .wrap padding).
export function CategoryChips({
  cat,
  categories,
}: {
  cat: string;
  categories: string[];
}) {
  const { setCategory } = useFilterParams();

  return (
    <div
      role="group"
      aria-label="Filter by category"
      className="-mx-6 mb-7 flex gap-2.5 overflow-x-auto px-6 pb-1 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {categories.map((c) => {
        const active = cat === c;
        return (
          <button
            key={c}
            onClick={() => setCategory(c)}
            aria-pressed={active}
            className={cn(
              "shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-[13.5px] font-medium transition-[background-color,border-color,color] duration-300 ease-brand",
              active
                ? "border-ink bg-ink text-cream"
                : "border-[var(--hairline)] bg-white/50 text-ink-soft hover:text-ink",
            )}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------- mobile: filter sheet ----------------------------- */

// "Filters" pill (with active-brand badge) opening a bottom sheet of brands.
export function FilterSheet({
  brands,
  allBrands,
  count,
}: {
  brands: string[];
  allBrands: string[];
  count: number;
}) {
  const { toggleBrand, clearBrands } = useFilterParams();
  const active = brands.length;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          className="flex cursor-pointer items-center gap-2 rounded-full border border-[var(--hairline)] bg-white/40 py-[11px] pl-[18px] pr-3.5 text-[13.5px] font-medium text-ink transition-[background-color,border-color] duration-500 ease-brand hover:bg-white/70 lg:hidden"
        >
          <SlidersIcon />
          Filters
          {active > 0 && (
            <span className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ink px-1 text-[11px] font-semibold leading-none text-cream">
              {active}
            </span>
          )}
        </button>
      </SheetTrigger>

      <SheetContent
        side="bottom"
        className="max-h-[82vh] gap-0 rounded-t-[26px] p-0"
      >
        <SheetHeader className="px-5 pb-3 pt-5">
          <SheetTitle className="text-base">Filters</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 pb-5">
          <h4 className="mb-3 text-xs uppercase tracking-label text-muted">Brand</h4>
          <div className="grid grid-cols-2 gap-x-5">
            {allBrands.map((b) => (
              <BrandRow
                key={b}
                label={b}
                active={brands.includes(b)}
                onClick={() => toggleBrand(b)}
              />
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-row gap-3 border-t border-[var(--hairline)] bg-popover px-5 py-4">
          <button
            type="button"
            onClick={clearBrands}
            disabled={active === 0}
            className="flex-1 cursor-pointer rounded-full border border-[var(--hairline)] bg-white/40 py-3.5 text-center text-sm font-semibold text-ink transition-[background-color,opacity] duration-500 ease-brand hover:bg-white/70 disabled:cursor-default disabled:opacity-40"
          >
            Clear all
          </button>
          <SheetClose className="flex-1 cursor-pointer rounded-full bg-rust py-3.5 text-center text-sm font-semibold text-cream transition-[background-color,transform] duration-500 ease-brand hover:bg-rust-deep active:scale-[0.98]">
            Show {count} result{count !== 1 ? "s" : ""}
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
