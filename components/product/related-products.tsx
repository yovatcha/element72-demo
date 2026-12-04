import type { Product } from "@/lib/commerce";
import { ProductGrid } from "@/components/product-grid";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;

  return (
    <section className="py-24">
      <h2 className="mb-[46px] text-[2rem]">You might also like</h2>
      <ProductGrid layout="related" products={products} sizes="(max-width: 1024px) 50vw, 33vw" />
    </section>
  );
}
