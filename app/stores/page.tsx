import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { STORE_DIRECTORY_URL, searchStores } from "@/data/stores";

export const metadata: Metadata = { title: "Find a store" };

export default async function StoresPage({ searchParams }: PageProps<"/stores">) {
  const { q } = await searchParams;
  const term = typeof q === "string" ? q : "";
  const stores = searchStores(term);

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Find your local Element72"
        title={
          <>
            See you outside.
            <br />
            Or in store.
          </>
        }
        description="A selection of stores from the official directory. Call ahead for current hours, product availability and sizes."
      />

      <form className="mb-10 flex max-w-lg items-end gap-3">
        <label className="flex flex-1 flex-col gap-2 text-xs">
          Search featured stores
          <input name="q" defaultValue={term} placeholder="City or store name" className="border bg-cream p-3 text-sm" />
        </label>
        <button className="bg-ink px-5 py-3 text-sm text-cream">Search</button>
      </form>

      {stores.map((store) => (
        <div key={store.name} className="grid gap-4 border-t py-7 md:grid-cols-[1fr_2fr_1fr]">
          <h2 className="text-xl">{store.name}</h2>
          <p className="text-sm text-muted">{store.address}</p>
          <a className="text-sm underline" href={`tel:${store.phone}`}>
            Call {store.phone}
          </a>
        </div>
      ))}
      {!stores.length && (
        <p className="py-8">No featured stores match. Try another city or view the complete directory.</p>
      )}

      <Link className="mt-10 inline-block border-b pb-3 text-sm" href={STORE_DIRECTORY_URL}>
        View all stores in the official directory ↗
      </Link>
    </PageContainer>
  );
}
