import type { Product } from "@/lib/commerce";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading } from "@/components/section-heading";

export function NewArrivals({ products }: { products: Product[] }) {
  return (
    <section className="wrap py-16 md:py-24">
      <SectionHeading label="01 / Just landed" title="New, for your next." href="/shop?collection=new" />
      <ProductGrid layout="home" products={products.filter((p) => p.collections?.includes("new")).slice(0, 4)} />
    </section>
  );
}
