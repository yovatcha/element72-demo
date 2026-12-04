// ─────────────────────────────────────────────────────────────────────────────
// THE SWAP POINT.
//
// Every product read in the app flows through this module. Today it re-exports
// the mock implementation. To go live against a headless backend (Shopify
// Storefront API or Medusa), reimplement these functions here — the UI never
// imports `mock.ts` or `data/products.ts` directly, so nothing downstream
// changes.
// ─────────────────────────────────────────────────────────────────────────────
export {
  getProducts,
  getProduct,
  getRelatedProducts,
  getAllSlugs,
  getCategories,
  getBrands,
  getMarqueeBrands,
} from "./mock";

export type {
  Product,
  CartLine,
  Category,
  Badge,
  SortOption,
  ProductQuery,
  SearchItem,
} from "./types";
