export type Category =
  | "Footwear"
  | "Clothing"
  | "Bags"
  | "Accessories"
  | "Drinkware"
  | "Outdoor Gear";

export type Badge = "New" | "Sale";

export type Product = {
  id: number;
  slug: string;
  name: string;
  brand: string;
  cat: Category;
  price: number; // THB integers
  oldPrice?: number;
  img: string;
  images?: string[];
  badge?: Badge;
  colors: string[];
  sizes: string[];
  desc: string;
  highlights?: readonly [string, string];
  audiences?: string[];
  activities?: string[];
  collections?: string[];
  subcategory?: string;
  sourceUrl?: string;
  unavailableSizes?: string[]; // Demonstration inventory only.
};

export type CartLine = {
  key: string; // `${id}-${size}-${color}`
  product: Product;
  size: string;
  color: string;
  qty: number;
};

export type SortOption = "featured" | "low" | "high";

export type ProductQuery = {
  cat?: string; // category | "All" | "Sale"
  brands?: string[];
  sort?: SortOption;
  audience?: string;
  activity?: string;
  subcategory?: string;
  collection?: string;
  size?: string;
  color?: string;
  min?: number;
  max?: number;
  q?: string; // free-text search over name / brand / category
};

// Lightweight product shape for the nav search index (kept small so it can be
// serialized from the server layout into the client search dialog).
export type SearchItem = Pick<
  Product,
  "slug" | "name" | "brand" | "cat" | "price" | "oldPrice" | "img"
>;
