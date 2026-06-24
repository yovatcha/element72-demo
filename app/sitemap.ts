import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/commerce";
import { CATEGORIES } from "@/data/products";
import { SITE_URL } from "./layout";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllSlugs();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/shop`, priority: 0.8 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.filter(
    (c) => c !== "All",
  ).map((c) => ({
    url: `${SITE_URL}/shop?cat=${encodeURIComponent(c)}`,
    priority: 0.6,
  }));

  const productRoutes: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${SITE_URL}/products/${slug}`,
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
