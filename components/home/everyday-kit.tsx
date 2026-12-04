import type { Product } from "@/lib/commerce";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading } from "@/components/section-heading";

// Hand-picked positions from the catalog order (demo merchandising).
const KIT_POSITIONS = [4, 1, 3, 6];

export function EverydayKit({ products }: { products: Product[] }) {
  const picks = KIT_POSITIONS.map((index) => products[index]).filter((p): p is Product => Boolean(p));

  return (
    <section className="wrap py-16 md:py-24">
      <SectionHeading label="03 / The everyday kit" title="Good gear goes everywhere." href="/shop" />
      <ProductGrid layout="home" products={picks} className="gap-y-5" />
    </section>
  );
}
