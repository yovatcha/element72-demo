import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { ACTIVITIES } from "@/lib/catalog";
import { SectionHeading } from "@/components/section-heading";

export function ActivityShowcase() {
  const [featured, rest] = [ACTIVITIES.slice(0, 2), ACTIVITIES.slice(2)];

  return (
    <section className="bg-paper-2 py-16 md:py-24">
      <div className="wrap">
        <SectionHeading label="02 / Follow your own route" title="What’s your kind of outside?" href="/activities" />
        <div className="grid gap-5 md:grid-cols-[1.35fr_1fr]">
          {featured.map((activity, index) => (
            <Link
              key={activity.slug}
              href={`/activities/${activity.slug}`}
              className={`group relative min-h-[320px] overflow-hidden ${index ? "md:mt-20" : "md:mb-20"}`}
            >
              <Image
                src={activity.image}
                alt={activity.name}
                fill
                sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-ink/5" />
              <div className="absolute bottom-7 left-7 right-7 text-cream">
                <span className="text-xs">{activity.text}</span>
                <div className="mt-3 flex justify-between text-3xl">
                  {activity.name}
                  <ArrowUpRightIcon />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {rest.map((activity) => (
            <Link
              key={activity.slug}
              href={`/activities/${activity.slug}`}
              className="rounded-full border border-ink/20 px-6 py-3 text-sm hover:bg-ink hover:text-cream"
            >
              {activity.name} ↗
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
