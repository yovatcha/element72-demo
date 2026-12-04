import { matchesProduct } from "@/lib/catalog";
import { PRODUCTS, CATEGORIES, MARQUEE_BRANDS } from "@/data/products";
import type { Product, ProductQuery } from "./types";

// Mock implementation of the commerce backend. To go live, the public API in
// `./index.ts` is reimplemented against Shopify Storefront / Medusa — this file
// (and the UI) stay untouched.

function filterAndSort(query: ProductQuery = {}): Product[] {
  const sort = query.sort ?? 'featured';
  let list = PRODUCTS.filter(p => matchesProduct(p,query));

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

// Storefront category list, including the "All" pseudo-category.
export async function getCategories(): Promise<string[]> {
  return [...CATEGORIES];
}

export async function getBrands(): Promise<string[]> {
  return [...new Set(PRODUCTS.map(p=>p.brand))].sort();
}

// Extra brand names shown only in the home-page marquee.
export async function getMarqueeBrands(): Promise<string[]> {
  return MARQUEE_BRANDS;
}
