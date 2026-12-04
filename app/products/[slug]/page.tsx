import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductBuyBox } from "@/components/product-buy-box";
import { ProductGallery } from "@/components/product-gallery";
import { ProductFeatures } from "@/components/product/product-features";
import { RelatedProducts } from "@/components/product/related-products";
import { Price } from "@/components/ui/price";
import { Reveal } from "@/components/ui/reveal";
import { brandSlug } from "@/lib/catalog";
import { getAllSlugs, getProduct, getRelatedProducts } from "@/lib/commerce";
import { productBreadcrumbJsonLd, productJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return { title: "Product not found" };

  const title = `${product.name} — ${product.brand}`;
  return {
    title,
    description: product.desc,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title,
      description: product.desc,
      type: "website",
      images: [{ url: product.img }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(slug);
  const categoryHref = `/shop?cat=${encodeURIComponent(product.cat)}`;

  return (
    <div className="wrap pt-[120px]">
      <JsonLd data={productJsonLd(product)} />
      <JsonLd data={productBreadcrumbJsonLd(product)} />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: product.cat, href: categoryHref },
          { label: product.brand },
        ]}
      />

      <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="lg:sticky lg:top-[110px]">
          <ProductGallery
            images={product.images?.length ? product.images : [product.img]}
            alt={product.name}
            brand={product.brand}
          />
        </Reveal>

        <Reveal>
          <div className="text-xs font-semibold uppercase tracking-label text-rust">
            <Link href={`/brands/${brandSlug(product.brand)}`}>{product.brand} ↗</Link>
          </div>
          <h1 className="my-[14px] text-[clamp(2rem,3.5vw,2.9rem)]">{product.name}</h1>
          <Price
            price={product.price}
            oldPrice={product.oldPrice}
            showSave
            className="font-display text-[26px] font-semibold"
          />

          <ProductBuyBox product={product} />
          {product.sourceUrl && (
            <a className="text-xs underline" href={product.sourceUrl}>
              Original product listing ↗
            </a>
          )}
          <p className="mt-3 text-xs text-muted">
            Concept catalog · Sizes and availability are demonstration data.
          </p>

          <p className="mt-6 text-[15px] leading-[1.7] text-ink-soft">{product.desc}</p>

          <ProductFeatures />
        </Reveal>
      </div>

      <RelatedProducts products={related} />
    </div>
  );
}
