import Link from "next/link";

export function InfoBar() {
  return (
    <div className="border-y border-ink/10">
      <div className="wrap flex flex-wrap justify-between gap-5 py-5 text-[10px] uppercase tracking-[.16em]">
        <span>Footwear, clothing & everyday equipment</span>
        <Link href="/stores">Meet us in store ↗</Link>
        <span>Curated catalog · Concept storefront</span>
      </div>
    </div>
  );
}
