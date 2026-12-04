"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Popover } from "radix-ui";
import type { Product } from "@/lib/commerce";
import { ACTIVITIES } from "@/lib/catalog";
import { ChevronDownIcon, CloseIcon, SlidersIcon } from "@/components/icons";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const FILTER_LABELS: Record<string, string> = {
  cat: "Category", brand: "Brand", size: "Size", color: "Color",
  activity: "Activity", audience: "For", subcategory: "Type",
  collection: "Collection", q: "Search",
};
const ALL_OPTIONS: Record<string, string> = {
  cat: "All categories", brand: "All brands", size: "All sizes",
  color: "All colors", activity: "All activities",
};
const ALL = "__all__";
const controlClass = "h-11 gap-3 rounded-lg border-[var(--hairline)] bg-cream px-3.5 text-[13px] font-medium shadow-none hover:border-olive/50 hover:bg-white focus-visible:ring-2 focus-visible:ring-olive/30 data-[state=open]:border-olive";
const selectedClass = "border-olive/30 bg-olive/6 text-olive";
const formatPrice = (value: string) => Number(value).toLocaleString("en-US");

export function CatalogFilters({ products }: { products: Product[] }) {
  const [pending, startTransition] = useTransition();
  const [priceOpen, setPriceOpen] = useState(false);
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  function navigate(next: URLSearchParams) {
    const query = next.toString();
    startTransition(() => router.push(query ? `${pathname}?${query}` : pathname, { scroll: false }));
  }

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    next.delete(key);
    if (value) next.set(key, value);
    navigate(next);
  }

  function remove(key: string, value: string) {
    const next = new URLSearchParams(params);
    next.delete(key, value);
    navigate(next);
  }

  function clearFilters() {
    const next = new URLSearchParams(params);
    [...Object.keys(FILTER_LABELS), "min", "max"].forEach(key => next.delete(key));
    navigate(next);
  }

  const selects = [
    ["cat", "Category", [...new Set(products.map(p => p.cat))]],
    ["brand", "Brand", [...new Set(products.map(p => p.brand))].sort()],
    ["size", "Size", [...new Set(products.flatMap(p => p.sizes))].sort()],
    ["color", "Color", [...new Set(products.flatMap(p => p.colors))].sort()],
    ["activity", "Activity", ACTIVITIES.map(a => a.slug)],
  ] as const;
  const activeFilters = [...params].filter(([key, value]) => FILTER_LABELS[key] && value);
  const min = params.get("min") ?? "";
  const max = params.get("max") ?? "";
  const hasPrice = !!(min || max);
  const activeCount = activeFilters.length + Number(hasPrice);
  const priceLabel = min && max ? `฿${formatPrice(min)} – ฿${formatPrice(max)}`
    : min ? `From ฿${formatPrice(min)}` : max ? `Up to ฿${formatPrice(max)}` : "Price";

  return (
    <section aria-label="Product filters" aria-busy={pending} className="mb-7 border-y border-[var(--hairline)] py-5">
      <div className="mb-3.5 flex min-h-5 items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-medium">
          <SlidersIcon aria-hidden="true" className="text-olive" />
          Filter by
          {activeCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-olive text-[10px] tabular-nums text-cream">{activeCount}</span>}
        </div>
        <span role="status" className="text-xs text-muted">{pending ? "Updating selection…" : ""}</span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {selects.map(([key, label, options]) => {
          const value = params.get(key) ?? "";
          const brands = key === "brand" ? params.getAll("brand") : [];
          return (
            <Select key={key} value={value || ALL} disabled={pending} onValueChange={value => update(key, value === ALL ? "" : value)}>
              <SelectTrigger aria-label={label} className={cn(controlClass, "w-full sm:w-auto sm:min-w-28 sm:max-w-64 data-[size=default]:h-11", value && selectedClass)}>
                <SelectValue placeholder={label}>
                  {brands.length > 1 ? `${brands.length} brands` : value ? key === "activity" ? ACTIVITIES.find(a => a.slug === value)?.name ?? value : value : label}
                </SelectValue>
              </SelectTrigger>
              <SelectContent position="popper" align="start" sideOffset={6} className="min-w-48 rounded-xl p-1.5">
                <SelectItem value={ALL} className="rounded-lg px-3 py-2.5 text-[13px] text-muted">{ALL_OPTIONS[key]}</SelectItem>
                {(value && !options.some(option => option === value) ? [value, ...options] : options).map(option => (
                  <SelectItem key={option} value={option} className="rounded-lg py-2.5 pl-3 text-[13px]">
                    {key === "activity" ? ACTIVITIES.find(a => a.slug === option)?.name ?? option : option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          );
        })}
        <Popover.Root open={priceOpen} onOpenChange={setPriceOpen}>
          <Popover.Trigger asChild>
            <button type="button" disabled={pending} className={cn(controlClass, "flex min-w-0 items-center justify-between sm:min-w-28 disabled:opacity-50", hasPrice && selectedClass)}>
              <span className="truncate">{priceLabel}</span><ChevronDownIcon aria-hidden="true" className="size-4 shrink-0 text-muted" />
            </button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content aria-label="Price range" align="end" sideOffset={10} collisionPadding={16} className="z-50 w-80 max-w-[calc(100vw-2rem)] rounded-xl bg-cream p-5 text-ink shadow-md ring-1 ring-ink/10">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold">Price range <span className="font-normal text-muted">· THB</span></p>
                <Popover.Close aria-label="Close price filter" className="grid size-8 place-items-center rounded-full hover:bg-paper-2"><CloseIcon aria-hidden="true" className="size-4" /></Popover.Close>
              </div>
              <form key={`${min}:${max}`} onSubmit={event => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const next = new URLSearchParams(params);
                for (const key of ["min", "max"]) {
                  const value = String(data.get(key) ?? "").trim();
                  next.delete(key);
                  if (value) next.set(key, value);
                }
                navigate(next);
                setPriceOpen(false);
              }}>
                <div className="flex items-center gap-3">
                  <label className="min-w-0 flex-1 text-xs text-muted">Minimum
                    <input name="min" aria-label="Minimum price in THB" type="number" inputMode="decimal" min="0" step="any" defaultValue={min} placeholder="0" onChange={event => {
                      const maximum = event.currentTarget.form?.elements.namedItem("max") as HTMLInputElement | null;
                      if (maximum) maximum.min = event.currentTarget.value || "0";
                    }} className="mt-2 h-11 w-full rounded-lg border bg-paper/50 px-3 text-base tabular-nums text-ink placeholder:text-muted focus-visible:outline-offset-2" />
                  </label>
                  <span aria-hidden="true" className="mt-6 text-muted">–</span>
                  <label className="min-w-0 flex-1 text-xs text-muted">Maximum
                    <input name="max" aria-label="Maximum price in THB" type="number" inputMode="decimal" min={min || "0"} step="any" defaultValue={max} placeholder="No limit" className="mt-2 h-11 w-full rounded-lg border bg-paper/50 px-3 text-base tabular-nums text-ink placeholder:text-muted focus-visible:outline-offset-2" />
                  </label>
                </div>
                <button type="submit" className="mt-5 h-11 w-full rounded-lg bg-olive text-[13px] font-medium text-cream hover:bg-rust-deep">Apply price</button>
              </form>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
      {activeCount > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5" aria-label="Active filters">
          {activeFilters.map(([key, value]) => {
            const label = key === "activity" ? ACTIVITIES.find(a => a.slug === value)?.name ?? value : key === "collection" && value === "new" ? "New & Trending" : value;
            return (
              <button key={`${key}:${value}`} type="button" disabled={pending} onClick={() => remove(key, value)} aria-label={`Remove ${FILTER_LABELS[key]}: ${label}`} className="group flex min-h-10 max-w-full items-center gap-2 rounded-md bg-paper-2 px-3 text-xs text-ink-soft hover:bg-olive/10 hover:text-olive disabled:opacity-50">
                <span className="truncate"><span className="text-muted">{FILTER_LABELS[key]}:</span> {label}</span>
                <CloseIcon aria-hidden="true" className="size-3 shrink-0 text-muted group-hover:text-olive" />
              </button>
            );
          })}
          {hasPrice && <button type="button" disabled={pending} aria-label="Remove price filter" onClick={() => {
            const next = new URLSearchParams(params);
            next.delete("min"); next.delete("max"); navigate(next);
          }} className="flex min-h-10 items-center gap-2 rounded-md bg-paper-2 px-3 text-xs text-ink-soft hover:bg-olive/10 hover:text-olive disabled:opacity-50">{priceLabel}<CloseIcon aria-hidden="true" className="size-3" /></button>}
          <button type="button" disabled={pending} onClick={clearFilters} className="min-h-10 px-2 text-xs text-muted underline decoration-muted/40 underline-offset-4 hover:text-ink disabled:opacity-50">Clear all</button>
        </div>
      )}
    </section>
  );
}
