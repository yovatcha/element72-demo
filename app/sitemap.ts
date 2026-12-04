import type { MetadataRoute } from "next";
import { getAllSlugs, getCategories } from "@/lib/commerce";
import { ACTIVITIES, brandSlug } from "@/lib/catalog";
import { getBrands } from "@/lib/commerce";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [slugs, categories] = await Promise.all([getAllSlugs(), getCategories()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/shop`, priority: 0.8 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.filter(
    (c) => c !== "All",
  ).map((c) => ({
    url: `${SITE_URL}/shop?cat=${encodeURIComponent(c)}`,
    priority: 0.6,
  }));

  const productRoutes: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${SITE_URL}/products/${slug}`,
    priority: 0.7,
  }));

  const brands = await getBrands();
  const added = ['/brands','/activities','/stores','/help',...brands.map(b=>`/brands/${brandSlug(b)}`),...ACTIVITIES.map(a=>`/activities/${a.slug}`)].map(path=>({url:SITE_URL+path,priority:0.6}));
  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...added];
}
