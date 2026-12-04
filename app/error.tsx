"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap py-20">
      <h1 className="text-3xl">We couldn’t load this page.</h1>
      <p className="my-5 text-muted">Please try again. Your cart is saved on this device.</p>
      <button className="bg-ink px-6 py-3 text-cream" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
