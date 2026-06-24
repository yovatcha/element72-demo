import { PRODUCTS } from "@/data/products";
import type { Product, ProductQuery } from "./types";

// Mock implementation of the commerce backend. To go live, the public API in
// `./index.ts` is reimplemented against Shopify Storefront / Medusa — this file
// (and the UI) stay untouched.

function filterAndSort(query: ProductQuery = {}): Product[] {
  const { cat = "All", brands = [], sort = "featured", q = "" } = query;
  const term = q.trim().toLowerCase();

  let list = PRODUCTS.filter((p) => {
    const matchesCat =
      cat === "All" ? true : cat === "Sale" ? !!p.oldPrice : p.cat === cat;
    const matchesBrand = brands.length ? brands.includes(p.brand) : true;
    const matchesTerm = term
      ? `${p.name} ${p.brand} ${p.cat}`.toLowerCase().includes(term)
      : true;
    return matchesCat && matchesBrand && matchesTerm;
  });

  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);

  return list;
}

export async function getProducts(query?: ProductQuery): Promise<Product[]> {
  return filterAndSort(query);
}

export async function getProduct(slug: string): Promise<Product | null> {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedProducts(
  slug: string,
  limit = 3,
): Promise<Product[]> {
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return [];
  const sameCat = PRODUCTS.filter(
    (p) => p.cat === product.cat && p.slug !== slug,
  );
  const pool = sameCat.length
    ? sameCat
    : PRODUCTS.filter((p) => p.slug !== slug);
  return pool.slice(0, limit);
}

export async function getAllSlugs(): Promise<string[]> {
  return PRODUCTS.map((p) => p.slug);
}
