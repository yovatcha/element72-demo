import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/page-container";
import { ProductGrid } from "@/components/product-grid";
import { brandSlug, shopUrl } from "@/lib/catalog";
import { getBrands, getProducts } from "@/lib/commerce";

async function findBrand(slug: string) {
  const brands = await getBrands();
  return brands.find((brand) => brandSlug(brand) === slug);
}

export async function generateStaticParams() {
  const brands = await getBrands();
  return brands.map((brand) => ({ slug: brandSlug(brand) }));
}

export async function generateMetadata({ params }: PageProps<"/brands/[slug]">): Promise<Metadata> {
  const brand = await findBrand((await params).slug);
  return brand ? { title: brand } : { title: "Brand not found" };
}

export default async function BrandPage({ params }: PageProps<"/brands/[slug]">) {
  const brand = await findBrand((await params).slug);
  if (!brand) notFound();

  const products = await getProducts({ brands: [brand] });

  return (
    <PageContainer>
      <Link href="/brands" className="text-xs">
        Brands A–Z / {brand}
      </Link>
      <h1 className="mb-6 mt-8 text-5xl">{brand}</h1>
      <Link className="mb-10 inline-block text-sm underline underline-offset-8" href={shopUrl({ brand })}>
        Filter {products.length} products ↗
      </Link>
      <ProductGrid products={products} />
    </PageContainer>
  );
}
