"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SearchItem } from "@/lib/commerce";
import { baht } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ProductImage } from "@/components/ui/product-image";
import { SearchIcon, CloseIcon, ArrowIcon } from "@/components/icons";

const MAX_RESULTS = 6;

// Instant product search overlay. Filters a lightweight client-side index
// (name / brand / category); Enter or a click opens the PDP, and "See all
// results" hands off to the server-rendered /shop?q= listing.
export function SearchDialog({
  open,
  onClose,
  index,
}: {
  open: boolean;
  onClose: () => void;
  index: SearchItem[];
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const term = q.trim();

  const results = useMemo(() => {
    const t = term.toLowerCase();
    if (!t) return [];
    return index
      .map((it) => {
        const hay = `${it.name} ${it.brand} ${it.cat}`.toLowerCase();
        if (!hay.includes(t)) return null;
        const starts =
          it.name.toLowerCase().startsWith(t) ||
          it.brand.toLowerCase().startsWith(t);
        return { it, rank: starts ? 0 : 1 };
      })
      .filter((x): x is { it: SearchItem; rank: number } => x !== null)
      .sort((a, b) => a.rank - b.rank)
      .slice(0, MAX_RESULTS)
      .map((x) => x.it);
  }, [term, index]);

  // Focus the input shortly after opening.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    return () => clearTimeout(t);
  }, [open]);

  // Lock body scroll while the overlay is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const close = () => {
    setQ("");
    onClose();
  };
  const goTo = (slug: string) => {
    close();
    router.push(`/products/${slug}`);
  };
  const seeAll = () => {
    close();
    router.push(`/shop?q=${encodeURIComponent(term)}`);
  };

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[active]) goTo(results[active].slug);
      else if (term) seeAll();
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      className="fixed inset-0 z-[60] bg-paper/95 backdrop-blur-xl data-open:animate-in"
    >
      {/* Click-outside backdrop */}
      <button
        aria-label="Close search"
        tabIndex={-1}
        onClick={close}
        className="absolute inset-0 cursor-default"
      />

      <div className="relative mx-auto flex max-w-[680px] flex-col px-5 pt-[104px]">
        <div className="flex items-center gap-3 border-b border-[var(--hairline)] pb-4">
          <SearchIcon className="shrink-0 text-ink-soft" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search products, brands…"
            aria-label="Search products"
            autoComplete="off"
            className="w-full bg-transparent font-display text-[clamp(1.35rem,5vw,2rem)] font-semibold text-ink placeholder:text-muted/60 focus:outline-none"
          />
          <button
            onClick={close}
            aria-label="Close search"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-soft transition-colors duration-300 ease-brand hover:bg-ink/[0.06] hover:text-ink"
          >
            <CloseIcon width={18} height={18} />
          </button>
        </div>

        <div className="mt-3">
          {term === "" ? (
            <p className="px-1 py-6 text-sm text-muted">
              Start typing to search the catalog.
            </p>
          ) : results.length === 0 ? (
            <p className="px-1 py-6 text-sm text-muted">
              No products match “{term}”.
            </p>
          ) : (
            <ul className="flex flex-col">
              {results.map((it, i) => (
                <li key={it.slug}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => goTo(it.slug)}
                    aria-current={i === active}
                    className={cn(
                      "flex w-full items-center gap-4 rounded-2xl p-2.5 text-left transition-colors duration-200 ease-brand",
                      i === active ? "bg-ink/[0.06]" : "hover:bg-ink/[0.04]",
                    )}
                  >
                    <span className="relative h-[54px] w-[54px] shrink-0 overflow-hidden rounded-xl bg-paper-2">
                      <ProductImage
                        src={it.img}
                        alt={it.name}
                        label={it.brand}
                        sizes="54px"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-rust">
                        {it.brand}
                      </span>
                      <span className="block truncate text-[15px] font-semibold text-ink">
                        {it.name}
                      </span>
                    </span>
                    <span className="shrink-0 text-[14px] font-semibold">
                      {baht(it.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {term !== "" && results.length > 0 && (
            <button
              onClick={seeAll}
              className="group mt-1 flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-3.5 text-sm font-semibold text-ink-soft transition-colors duration-300 ease-brand hover:bg-ink/[0.04] hover:text-ink"
            >
              See all results for “{term}”
              <ArrowIcon className="transition-transform duration-500 ease-brand group-hover:translate-x-[3px]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
