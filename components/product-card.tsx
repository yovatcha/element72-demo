import Link from "next/link";
import type { Product } from "@/lib/commerce/types";
import { baht } from "@/lib/format";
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
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`product-tile group flex flex-col ${big ? "sm:col-span-2 sm:row-span-2" : ""}`}
    >
      <div
        className={`relative overflow-hidden rounded-sm border border-[var(--hairline-2)] bg-paper-2 ${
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
          sizes={sizes ?? (big ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw")}
          className="object-contain p-4 transition-transform duration-[650ms] ease-brand group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 translate-y-2.5 rounded-full bg-paper/90 p-3 text-center text-[13px] font-semibold opacity-0 backdrop-blur-md transition-[opacity,transform,translate] duration-400 ease-brand group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          View product
        </div>
      </div>

      <div className="mb-1.5 mt-4 text-[11px] font-semibold uppercase tracking-label text-rust">
        {product.brand}
      </div>
      <div className="text-[15px] font-semibold leading-[1.35] text-ink">
        {product.name}
      </div>
      <div className="mt-2 text-[15px] font-semibold">
        {baht(product.price)}
        {product.oldPrice && (
          <span className="ml-2 font-normal text-muted line-through">
            {baht(product.oldPrice)}
          </span>
        )}
      </div>
    </Link>
  );
}
