import { BrandShowcase } from "@/components/brand-showcase";
import { SectionHeading } from "@/components/section-heading";
import { BRAND_STORIES } from "@/lib/brand-stories";

export function BrandStoriesSection({ brands }: { brands: string[] }) {
  return (
    <section className="wrap border-t py-16 md:py-24">
      <SectionHeading label="04 / People who make good things" title="Independent spirits. Shared ground." href="/brands" />
      <BrandShowcase brands={BRAND_STORIES.filter((story) => brands.includes(story.name))} />
    </section>
  );
}
