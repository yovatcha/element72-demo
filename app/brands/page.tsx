import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { brandSlug } from "@/lib/catalog";
import { getBrands, getProducts } from "@/lib/commerce";

export const metadata: Metadata = { title: "Brands A–Z" };

export default async function BrandsPage() {
  const [brands, products] = await Promise.all([getBrands(), getProducts()]);

  return (
    <PageContainer>
      <PageHeader
        eyebrow="The makers behind the gear"
        title="Brands A–Z"
        description="Explore the brands in our curated sample catalog."
      />
      {brands.map((brand) => (
        <Link
          key={brand}
          href={`/brands/${brandSlug(brand)}`}
          className="flex items-center justify-between border-t py-7 text-2xl"
        >
          <span>{brand}</span>
          <span className="text-xs text-muted">{products.filter((product) => product.brand === brand).length} products ↗</span>
        </Link>
      ))}
    </PageContainer>
  );
}
