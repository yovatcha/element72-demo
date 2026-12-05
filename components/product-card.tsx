import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { Product } from "@/lib/commerce/types";
import { baht } from "@/lib/format";
import { ProductQuickPeek } from "@/components/product/product-quick-peek";
import { ProductImage } from "@/components/ui/product-image";

// Product tile. `big` spans 2x2 in the home bento grid.
export function ProductCard({
  product,
  big = false,
  priority = false,
  sizes,
}: {
  product: Product;
  big?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const imageSizes = sizes ?? (big ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw");
  const alternateImage = product.images?.find((image) => image && image !== product.img);
  const colorway = product.colors[0];
  const optionSummary = product.sizes.length > 1
    ? `${product.sizes.length} sizes`
    : product.colors.length > 1 ? `${product.colors.length} colors` : colorway || product.sizes[0];
  const details = product.highlights ?? [product.subcategory || product.cat, optionSummary].filter(Boolean);

  return (
    <article className={`product-tile relative flex flex-col ${big ? "sm:col-span-2 sm:row-span-2" : ""}`}>
      <Link href={`/products/${product.slug}`} className="group flex flex-1 flex-col">
        <div
          className={`relative overflow-hidden rounded-sm bg-white outline-1 -outline-offset-1 outline-black/12 ${
            big ? "aspect-square sm:aspect-auto sm:h-full sm:min-h-[420px]" : "aspect-square"
          }`}
        >
          {product.badge && (
            <div
              className={`absolute left-3.5 top-3.5 z-10 rounded-full px-[11px] py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-cream ${
                product.badge === "Sale" ? "bg-rust" : "bg-ink"
              }`}
            >
              {product.badge}
            </div>
          )}
          <ProductImage
            src={product.img}
            alt={product.name}
            label={product.brand}
            priority={priority}
            sizes={imageSizes}
            className="object-contain p-1.5"
          />
          {alternateImage && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-400 ease-brand group-hover:opacity-100 group-focus-visible:opacity-100">
              <ProductImage
                src={alternateImage}
                alt=""
                showPlaceholder={false}
                sizes={imageSizes}
                className="bg-white object-contain p-1.5"
              />
            </div>
          )}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-2 bottom-2 z-10 flex items-center gap-2 opacity-0 transition-opacity duration-300 ease-brand group-hover:opacity-100 group-focus-visible:opacity-100">
            {colorway && (
              <span className="min-w-0 truncate rounded-full bg-paper/95 px-3 py-2 text-xs font-semibold text-ink">
                {colorway}
              </span>
            )}
            <span className="ml-auto grid size-8 shrink-0 place-items-center rounded-full bg-rust text-cream">
              <ArrowUpRightIcon size={15} weight="bold" />
            </span>
          </div>
        </div>

        <div className="mb-1.5 mt-4 text-[11px] font-semibold uppercase tracking-label text-rust">
          {product.brand}
        </div>
        <div className="text-[15px] font-semibold leading-[1.35] text-ink">
          {product.name}
        </div>
        <div className="mt-auto flex flex-wrap gap-x-2 pt-2 text-[15px] font-semibold">
          {baht(product.price)}
          {product.oldPrice && (
            <span className="font-normal text-muted line-through">
              {baht(product.oldPrice)}
            </span>
          )}
        </div>
      </Link>
      <ProductQuickPeek name={product.name} details={details} />
    </article>
  );
}
