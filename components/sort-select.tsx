"use client";

import { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { SortOption } from "@/lib/commerce/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Sort: Featured" },
  { value: "low", label: "Price: Low to High" },
  { value: "high", label: "Price: High to Low" },
];

export function SortSelect({ sort }: { sort: SortOption }) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const searchParams = useSearchParams();

  function onChange(value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (value === "featured") next.delete("sort");
    else next.set("sort", value);
    const qs = next.toString();
    startTransition(() => router.push(qs ? `/shop?${qs}` : "/shop", { scroll: false }));
  }

  return (
    <div className="flex items-center gap-3" aria-busy={pending}>
    <span role="status" className="text-xs text-muted">{pending ? "Sorting…" : ""}</span>
    <Select value={sort} onValueChange={onChange}>
      <SelectTrigger
        aria-label="Sort products"
        className="h-auto cursor-pointer gap-3 rounded-full border-[var(--hairline)] bg-white/40 py-[11px] pr-3.5 pl-[18px] text-[13.5px] font-medium text-ink shadow-none transition-[background-color,border-color] duration-500 ease-brand hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-ring/40"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        position="popper"
        align="end"
        sideOffset={8}
        className="min-w-(--radix-select-trigger-width) rounded-2xl p-1.5"
      >
        {OPTIONS.map((o) => (
          <SelectItem
            key={o.value}
            value={o.value}
            className="rounded-xl py-2 pr-8 pl-3 text-[13.5px]"
          >
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
    </div>
  );
}
