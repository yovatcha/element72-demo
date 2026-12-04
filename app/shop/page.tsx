import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CatalogFilters } from "@/components/catalog-filters";
import { ProductGrid } from "@/components/product-grid";
import { EmptyResults } from "@/components/shop/empty-results";
import { SortSelect } from "@/components/sort-select";
import { ACTIVITIES } from "@/lib/catalog";
import { getProducts } from "@/lib/commerce";
import type { ProductQuery } from "@/lib/commerce";
import { parseProductQuery } from "@/lib/search-params";

export const metadata: Metadata = {
  title: "Shop the collection",
  robots: { index: false },
};

function shopTitle(query: ProductQuery) {
  if (query.q) return `Results for “${query.q}”`;
  if (query.collection === "new") return "New & Trending";
  return (
    query.subcategory ??
    query.audience ??
    ACTIVITIES.find((activity) => activity.slug === query.activity)?.name ??
    (query.brands?.length ? query.brands.join(", ") : undefined) ??
    query.cat ??
    "The full collection"
  );
}

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const query = parseProductQuery(await searchParams);
  const [products, catalog] = await Promise.all([getProducts(query), getProducts()]);

  return (
    <div className="wrap py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }]} />

      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-3 text-[10px] uppercase tracking-widest text-olive">Selected for your everyday</p>
          <h1 className="text-4xl md:text-5xl">{shopTitle(query)}</h1>
        </div>
        <p className="text-xs text-muted">Curated sample catalog · {catalog.length} products</p>
      </div>

      <CatalogFilters products={catalog} />

      <div className="mb-7 flex items-center justify-between">
        <p className="text-sm" aria-live="polite">
          {products.length} products
        </p>
        <SortSelect sort={query.sort ?? "featured"} />
      </div>

      {products.length ? <ProductGrid layout="shop" products={products} /> : <EmptyResults />}
    </div>
  );
}
