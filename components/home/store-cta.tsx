import Link from "next/link";

export function StoreCta() {
  return (
    <section className="wrap py-12">
      <div className="grid gap-8 bg-olive-deep p-8 text-cream md:grid-cols-[1.4fr_1fr] md:p-14">
        <h2 className="text-3xl font-medium md:text-5xl">
          Good to browse.
          <br />
          Better to try on.
        </h2>
        <div className="flex flex-col items-start justify-center">
          <p className="mb-6 max-w-sm text-sm leading-7 text-cream/70">
            Get a feel for your next pair. Find Element72 stores and explore the gear in person.
          </p>
          <Link href="/stores" className="border-b pb-2 text-sm">
            Find your nearest store ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
