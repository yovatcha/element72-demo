"use client";

import { useState } from "react";
import type { Product } from "@/lib/commerce/types";
import { useCart } from "@/lib/cart-store";
import { baht } from "@/lib/format";
import { Button } from "@/components/ui/button";

// Interactive PDP controls: variant + quantity selection and add-to-cart.
export function ProductBuyBox({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [notify, setNotify] = useState(false);
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  const openDrawer = useCart((s) => s.openDrawer);

  const handleAdd = () => {
    add(product, size, color, qty);
    openDrawer();
  };

  const unavailable = product.unavailableSizes?.includes(size);
  return (
    <div>
      <details className="mt-5 border-y py-4 text-sm"><summary>Size & fit guide</summary><p className="mt-3 text-muted">Sizing varies by model. Use the original product listing for the correct brand chart, or try your fit in store. These options demonstrate the selection flow.</p></details>
      <p className="mt-4 text-xs text-olive" aria-live="polite">{unavailable ? 'Unavailable — demo inventory' : 'Available to add — demo inventory'}</p>
      {notify && <div className="my-4 border p-4"><form onSubmit={e=>{e.preventDefault();setNotify(false);}}><label className="flex flex-col gap-2 text-sm">Email address<input type="email" required className="border p-3" /></label><p className="my-3 text-xs text-muted">Preview only. Your email will not be stored or sent.</p><button type="submit" className="underline">Close preview</button></form></div>}
      <div className="mb-3 mt-[30px] text-xs font-semibold uppercase tracking-label text-muted">
        Color — {color}
      </div>
      <div className="flex flex-wrap gap-2.5">
        {product.colors.map((c) => (
          <button
            key={c}
            aria-pressed={color===c}
            onClick={() => setColor(c)}
            className={`rounded-full border px-[18px] py-2.5 text-[13.5px] font-medium transition-all duration-[350ms] ease-brand ${
              color === c
                ? "border-ink bg-ink text-cream"
                : "border-[var(--hairline)] hover:border-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-3 mt-[30px] text-xs font-semibold uppercase tracking-label text-muted">
        Size
      </div>
      <div className="flex flex-wrap gap-2.5">
        {product.sizes.map((s) => (
          <button
            key={s}
            aria-pressed={size===s}
            onClick={() => setSize(s)}
            className={`min-w-[54px] rounded-[13px] border px-2 py-[13px] text-center text-sm font-semibold transition-all duration-[350ms] ease-brand ${
              size === s
                ? "border-ink bg-ink text-cream"
                : "border-[var(--hairline)] hover:border-ink"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="my-[30px] flex items-center gap-3.5">
        <div className="flex items-center overflow-hidden rounded-full border border-[var(--hairline)]">
          <button
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-[50px] w-[46px] text-[18px] text-ink-soft transition-colors duration-300 hover:bg-ink/5"
          >
            −
          </button>
          <span className="w-10 text-center font-semibold">{qty}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => setQty((q) => q + 1)}
            className="h-[50px] w-[46px] text-[18px] text-ink-soft transition-colors duration-300 hover:bg-ink/5"
          >
            +
          </button>
        </div>
        <Button
          variant="rust"
          size="lg"
          withArrow
          onClick={unavailable ? () => setNotify(true) : handleAdd}
          className="flex-1 justify-center"
        >
          {unavailable ? "Notify me — demo" : `Add to Cart · ${baht(product.price * qty)}`}
        </Button>
      </div>
    </div>
  );
}
