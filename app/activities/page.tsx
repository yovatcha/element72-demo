import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ACTIVITIES } from "@/lib/catalog";

export const metadata: Metadata = { title: "Shop by Activity" };

export default function ActivitiesPage() {
  return (
    <PageContainer>
      <PageHeader eyebrow="Start with what you love" title="Your day. Your way." />
      {ACTIVITIES.map((activity, index) => (
        <Link
          key={activity.slug}
          href={`/activities/${activity.slug}`}
          className="grid items-center gap-4 border-t py-8 md:grid-cols-[80px_1fr_1fr_30px]"
        >
          <span className="text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
          <h2 className="text-3xl">{activity.name}</h2>
          <p className="text-sm text-muted">{activity.text}</p>
          <span aria-hidden="true">↗</span>
        </Link>
      ))}
    </PageContainer>
  );
}
