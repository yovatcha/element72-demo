import type { Product } from "@/lib/commerce";
import { SITE_URL } from "@/lib/site";

export function productJsonLd(product: Product) {
  return {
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
}

export function productBreadcrumbJsonLd(product: Product) {
  return {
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
}
