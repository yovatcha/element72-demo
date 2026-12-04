import Link from "next/link";

export function SectionHeading({
  label,
  title,
  href,
}: {
  label: string;
  title: string;
  href: string;
}) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
      <div>
        <p className="mb-4 text-[10px] uppercase tracking-[.2em] text-muted">{label}</p>
        <h2 className="max-w-xl text-3xl font-medium tracking-tight md:text-4xl">{title}</h2>
      </div>
      <Link className="text-xs underline underline-offset-8" href={href}>
        Explore all ↗
      </Link>
    </div>
  );
}
