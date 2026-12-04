import type { ProductQuery, SortOption } from "@/lib/commerce";

export type RawSearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

function toNumber(value: string | string[] | undefined) {
  const text = first(value);
  if (!text) return undefined;
  const parsed = Number(text);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function toList(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value;
  return value ? [value] : [];
}

function toSort(value: string | string[] | undefined): SortOption {
  const text = first(value);
  return text === "low" || text === "high" ? text : "featured";
}

/** Parse `/shop` URL search params into a typed catalog query. */
export function parseProductQuery(raw: RawSearchParams): ProductQuery {
  return {
    cat: first(raw.cat),
    brands: toList(raw.brand),
    audience: first(raw.audience),
    activity: first(raw.activity),
    subcategory: first(raw.subcategory),
    collection: first(raw.collection),
    q: first(raw.q),
    size: first(raw.size),
    color: first(raw.color),
    min: toNumber(raw.min),
    max: toNumber(raw.max),
    sort: toSort(raw.sort),
  };
}
