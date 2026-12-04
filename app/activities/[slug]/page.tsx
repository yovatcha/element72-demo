import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/page-container";
import { ProductGrid } from "@/components/product-grid";
import { ACTIVITIES, shopUrl } from "@/lib/catalog";
import { getProducts } from "@/lib/commerce";

const findActivity = (slug: string) => ACTIVITIES.find((activity) => activity.slug === slug);

export function generateStaticParams() {
  return ACTIVITIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/activities/[slug]">): Promise<Metadata> {
  const activity = findActivity((await params).slug);
  return activity ? { title: activity.name, description: activity.text } : { title: "Activity not found" };
}

export default async function ActivityPage({ params }: PageProps<"/activities/[slug]">) {
  const { slug } = await params;
  const activity = findActivity(slug);
  if (!activity) notFound();

  const products = await getProducts({ activity: slug });

  return (
    <PageContainer>
      <Link className="text-xs" href="/activities">
        Shop by Activity
      </Link>
      <h1 className="mb-5 mt-8 text-5xl">{activity.name}</h1>
      <p className="mb-8 text-muted">{activity.text}</p>
      <Link href={shopUrl({ activity: slug })} className="mb-10 inline-block text-sm underline underline-offset-8">
        Filter {products.length} products ↗
      </Link>
      <ProductGrid products={products} />
    </PageContainer>
  );
}
