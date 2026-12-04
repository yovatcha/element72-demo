import Link from "next/link";

export function EmptyResults() {
  return (
    <div className="border-b py-20">
      <h2 className="text-2xl">A different route might help.</h2>
      <p className="my-4 text-muted">
        No products match this combination in our sample catalog. Try removing a filter.
      </p>
      <Link href="/shop" className="underline underline-offset-8">
        Browse all products
      </Link>
    </div>
  );
}
