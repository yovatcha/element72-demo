import Link from "next/link";
import { getProducts } from "@/lib/commerce";
import { BRANDS, MARQUEE_BRANDS } from "@/data/products";
import { SITE_URL } from "./layout";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { Bezel } from "@/components/ui/bezel";
import { Reveal } from "@/components/ui/reveal";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/ui/product-image";
import { HeroCard } from "@/components/hero-card";
import { ArrowIcon } from "@/components/icons";
import { BannerCarousel, type BannerSlide } from "@/components/banner-carousel";

const STATS = [
  ["20+", "Global Brands"],
  ["2,400+", "Products"],
  ["4.9★", "Customer Rating"],
];

// Promotional banners (public/products/banner-website). Spaces URL-encoded.
const BANNER_SLIDES: BannerSlide[] = [
  "September Promotion-09.jpg",
  "September Promotion-10.jpg",
  "September Promotion-11.jpg",
  "September Promotion-12.jpg",
  "September Promotion-13.jpg",
].map((file, i) => ({
  src: `/products/banner-website/${encodeURIComponent(file)}`,
  alt: `Element72 seasonal promotion ${i + 1}`,
  href: "/shop?cat=Sale",
}));

export default async function HomePage() {
  const products = await getProducts();
  const heroProduct = products[3]; // Topo Designs Klettersack
  const bento = [products[0], products[1], products[2], products[5], products[7]];
  const categoryTiles: [string, string][] = [
    ["Footwear", products[4].img],
    ["Bags", products[3].img],
    ["Outdoor Gear", products[6].img],
    ["Drinkware", products[1].img],
  ];

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Element72",
    url: SITE_URL,
    description:
      "Thailand's home for urban outdoor and lifestyle gear — twenty of the world's best brands, one curated store.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangkok",
      addressCountry: "TH",
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
      />

      {/* HERO */}
      <header className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-olive-deep pt-[104px] text-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 80% 10%, rgba(20,18,14,.18), transparent 60%)",
          }}
        />
        <div className="wrap relative z-[2] flex w-full items-center py-12">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="ml-2 lg:ml-20">
              <Eyebrow onDark>Urban Outdoor · Est. Bangkok</Eyebrow>
              <h1 className="my-[clamp(0.9rem,2vh,1.4rem)] text-[clamp(2.4rem,4.6vw,4.3rem)] font-semibold">
                Built for the city.
                <br />
                <em className="not-italic text-sand">Ready for the wild.</em>
              </h1>
              <p className="mb-7 max-w-[460px] text-[clamp(0.95rem,1.5vw,1.0625rem)] leading-[1.6] text-cream/[0.74]">
                Twenty of the world&apos;s best outdoor and lifestyle brands, curated for
                the way you actually live — from the morning commute to the weekend
                trailhead.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Button href="/shop" variant="rust" size="lg" withArrow>
                  Shop New In
                </Button>
                <Button
                  href="/shop?cat=Outdoor+Gear"
                  variant="ghost"
                  className="!border-cream/25 !text-cream hover:!bg-cream hover:!text-olive-deep"
                >
                  Explore Gear
                </Button>
              </div>
              <div className="mt-[clamp(1.5rem,3.5vh,2.25rem)] flex flex-wrap gap-9 border-t border-cream/15 pt-[clamp(1.1rem,2.5vh,1.6rem)]">
                {STATS.map(([n, l]) => (
                  <div key={l}>
                    <div className="font-display text-[clamp(1.6rem,2.6vw,1.875rem)] font-semibold text-cream">
                      {n}
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-[0.12em] text-cream/60">
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Reveal>
              <HeroCard
                src="/products/mockup_jacket.png"
                alt="Nylon Field Jacket"
                eyebrow="New In · Outerwear"
                name="Nylon Field Jacket"
                price="฿6,900"
                href="/products/gramicci-nylon-field-jacket-olive"
              />
            </Reveal>
          </div>
        </div>

        {/* Marquee — sits at the bottom via the header's justify-between */}
        <div className="relative z-[2] overflow-hidden border-t border-cream/[0.13] py-[18px]">
          <div className="marquee-track">
            {[...BRANDS, ...MARQUEE_BRANDS, ...BRANDS, ...MARQUEE_BRANDS].map((b, i) => (
              <span
                key={i}
                className="font-display text-[20px] font-medium tracking-[0.02em] text-cream/[0.42]"
              >
                {b} ✦
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* PROMO CAROUSEL */}
      <section className="wrap pt-4 sm:pt-20">
        <Reveal>
          <BannerCarousel slides={BANNER_SLIDES} />
        </Reveal>
      </section>

      {/* NEW ARRIVALS */}
      <section className="wrap py-8 lg:py-24">
        <div className="mb-[46px] flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Just Landed</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)]">New Arrivals</h2>
          </div>
          <Button href="/shop" variant="ghost">
            View all
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-[22px] sm:grid-cols-4 sm:[grid-auto-rows:1fr]">
          {bento.map((p, i) => (
            <ProductCard key={p.id} product={p} big={i === 0} priority={i === 0} />
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="wrap pb-8 lg:pb-24 pt-[30px]">
        <div className="mb-[46px]">
          <Eyebrow>Find your fit</Eyebrow>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)]">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {categoryTiles.map(([name, img]) => (
            <Reveal key={name}>
              <Link
                href={`/shop?cat=${encodeURIComponent(name)}`}
                className="group relative flex aspect-[3/4] items-end overflow-hidden rounded-3xl bg-olive-deep p-[26px] text-cream transition-transform duration-[600ms] ease-brand hover:-translate-y-1.5"
              >
                <div className="absolute inset-0">
                  <ProductImage
                    src={img}
                    alt={name}
                    label={name}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover opacity-[0.78] transition-transform duration-[900ms] ease-brand group-hover:scale-[1.07]"
                  />
                </div>
                <div
                  aria-hidden
                  className="absolute inset-0 z-[1]"
                  style={{
                    background:
                      "linear-gradient(180deg,transparent 30%,rgba(20,18,14,.78))",
                  }}
                />
                <div className="relative z-[2]">
                  <h3 className="text-2xl">{name}</h3>
                  <span className="mt-1.5 flex items-center gap-1.5 text-xs opacity-80">
                    Shop now <ArrowIcon />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROMO */}
      <section className="wrap py-8 lg:py-24">
        <Reveal>
          <div className="relative grid items-center gap-10 overflow-hidden rounded-[32px] bg-ink p-8 text-cream sm:p-[70px] lg:grid-cols-[1.2fr_0.8fr]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(90% 120% at 90% 50%, rgba(246,242,234,.12), transparent 55%)",
              }}
            />
            <div className="relative z-[2]">
              <Eyebrow onDark>Season SS26</Eyebrow>
              <h2 className="mt-[18px] text-[clamp(2rem,4vw,3.4rem)]">
                Up to 30% off
                <br />
                end-of-season gear
              </h2>
              <p className="my-[18px] max-w-[440px] text-cream/70">
                Limited stock on select Topo Designs, Kelty and Snow Peak favorites. When
                it&apos;s gone, it&apos;s gone.
              </p>
              <Button href="/shop?cat=Sale" variant="rust" size="lg" withArrow>
                Shop the Sale
              </Button>
            </div>
            <Bezel dark ratio="1" className="relative z-[2]">
              <ProductImage
                src={heroProduct.img}
                alt="On sale"
                label="On Sale"
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
            </Bezel>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
