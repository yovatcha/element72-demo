import type { Metadata } from "next";
import { getProducts } from "@/lib/commerce";
import type { SortOption } from "@/lib/commerce/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ProductCard } from "@/components/product-card";
import { Filters, CategoryChips, FilterSheet } from "@/components/filters";
import { SortSelect } from "@/components/sort-select";

type SearchParams = Promise<{
  cat?: string;
  brand?: string | string[];
  sort?: string;
  q?: string;
}>;

function parse(params: Awaited<SearchParams>) {
  const cat = params.cat ?? "All";
  const brands = Array.isArray(params.brand)
    ? params.brand
    : params.brand
      ? [params.brand]
      : [];
  const sort = (["featured", "low", "high"] as const).includes(
    params.sort as SortOption,
  )
    ? (params.sort as SortOption)
    : "featured";
  const q = (params.q ?? "").trim();
  return { cat, brands, sort, q };
}

function heading(cat: string, q: string) {
  if (q) return { eyebrow: "Search", title: `“${q}”` };
  if (cat === "Sale") return { eyebrow: "On Sale", title: "Season Sale" };
  if (cat === "All") return { eyebrow: "All Products", title: "The Full Collection" };
  return { eyebrow: cat, title: cat };
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const { cat, q } = parse(await searchParams);
  const { title } = heading(cat, q);
  if (q) {
    return {
      title: `Search: ${q} — Shop`,
      description: `Search results for “${q}” at Element72 — curated urban outdoor & lifestyle gear, shipped across Thailand.`,
      alternates: { canonical: `/shop?q=${encodeURIComponent(q)}` },
      robots: { index: false },
    };
  }
  return {
    title: `${title} — Shop`,
    description: `Browse ${title.toLowerCase()} from Element72 — curated urban outdoor & lifestyle gear, shipped across Thailand.`,
    alternates: { canonical: cat === "All" ? "/shop" : `/shop?cat=${encodeURIComponent(cat)}` },
  };
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { cat, brands, sort, q } = parse(await searchParams);
  const products = await getProducts({ cat, brands, sort, q });
  const { eyebrow, title } = heading(cat, q);

  return (
    <div className="wrap pt-[130px]">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mb-9 mt-4 text-[clamp(2.2rem,4vw,3.2rem)]">{title}</h2>

      {/* Mobile: horizontal category chip rail (desktop uses the sidebar) */}
      <CategoryChips cat={cat} />

      <div className="grid items-start gap-[42px] lg:grid-cols-[248px_1fr]">
        <Filters cat={cat} brands={brands} />

        <div>
          <div className="mb-[30px] flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm text-muted">
              {products.length} product{products.length !== 1 ? "s" : ""}
            </span>
            <div className="flex items-center gap-2.5">
              <FilterSheet brands={brands} count={products.length} />
              <SortSelect sort={sort} />
            </div>
          </div>

          {products.length ? (
            <div className="grid grid-cols-2 gap-[22px] lg:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} sizes="(max-width: 1024px) 50vw, 33vw" />
              ))}
            </div>
          ) : (
            <div className="py-[60px] text-center text-muted">
              No products match these filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
