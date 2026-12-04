import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getRelatedProducts, getAllSlugs } from "@/lib/commerce";
import { SITE_URL } from "@/app/layout";
import { Price } from "@/components/ui/price";
import { Reveal } from "@/components/ui/reveal";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import { ProductBuyBox } from "@/components/product-buy-box";
import { TruckIcon, ShieldIcon, LeafIcon } from "@/components/icons";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: `${product.name} — ${product.brand}`,
    description: product.desc,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} — ${product.brand}`,
      description: product.desc,
      type: "website",
      images: [{ url: product.img }],
    },
  };
}

const FEATURES = [
 [TruckIcon, "Shipping options and prices shown at demo checkout are illustrative."],
 [ShieldIcon, "Check the official website for current warranty and return terms."],
 [LeafIcon, "Visit a store for help choosing your size and fit."],
] as const;

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(slug);

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images?.length ? product.images : [product.img],
    description: product.desc,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/products/${product.slug}`,
      priceCurrency: "THB",
      price: product.price,
      
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: product.cat,
        item: `${SITE_URL}/shop?cat=${encodeURIComponent(product.cat)}`,
      },
      { "@type": "ListItem", position: 3, name: product.name },
    ],
  };

  return (
    <div className="wrap pt-[120px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <div className="mb-[26px] flex items-center gap-2 text-[13px] text-muted">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span>/</span>
        <Link href={`/shop?cat=${encodeURIComponent(product.cat)}`} className="hover:text-ink">
          {product.cat}
        </Link>
        <span>/</span>
        <b className="font-medium text-ink">{product.brand}</b>
      </div>

      <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Gallery */}
        <Reveal className="lg:sticky lg:top-[110px]">
          <ProductGallery
            images={product.images?.length ? product.images : [product.img]}
            alt={product.name}
            brand={product.brand}
          />
        </Reveal>

        {/* Info */}
        <Reveal>
          <div className="text-xs font-semibold uppercase tracking-label text-rust">
            <Link href={`/brands/${product.brand.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`}>{product.brand} ↗</Link>
          </div>
          <h1 className="my-[14px] text-[clamp(2rem,3.5vw,2.9rem)]">{product.name}</h1>
          <Price
            price={product.price}
            oldPrice={product.oldPrice}
            showSave
            className="font-display text-[26px] font-semibold"
          />

          <ProductBuyBox product={product} />
          {product.sourceUrl && <a className="text-xs underline" href={product.sourceUrl}>Original product listing ↗</a>}
          <p className="mt-3 text-xs text-muted">Concept catalog · Sizes and availability are demonstration data.</p>

          <p className="mt-6 text-[15px] leading-[1.7] text-ink-soft">{product.desc}</p>

          <div className="mt-[34px] flex flex-col gap-4 border-t border-[var(--hairline)] pt-[26px]">
            {FEATURES.map(([Icon, text]) => (
              <div key={text} className="flex items-start gap-[13px] text-sm text-ink-soft">
                <span className="mt-px flex-shrink-0 text-olive">
                  <Icon />
                </span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Related */}
      <section className="py-24">
        <h2 className="mb-[46px] text-[2rem]">You might also like</h2>
        <div className="grid grid-cols-2 gap-[22px] lg:grid-cols-3">
          {related.map((r) => (
            <ProductCard key={r.id} product={r} sizes="(max-width: 1024px) 50vw, 33vw" />
          ))}
        </div>
      </section>
    </div>
  );
}
