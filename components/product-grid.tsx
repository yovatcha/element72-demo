import type { Product } from "@/lib/commerce";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/utils";

const COLUMNS = {
  default: "grid-cols-2 gap-6 lg:grid-cols-4",
  shop: "grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4",
  home: "grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4",
  related: "grid-cols-2 gap-[22px] lg:grid-cols-3",
} as const;

export function ProductGrid({
  products,
  layout = "default",
  sizes,
  className,
}: {
  products: Product[];
  layout?: keyof typeof COLUMNS;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={cn("grid", COLUMNS[layout], className)}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} sizes={sizes} />
      ))}
    </div>
  );
}
