"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useCart, cartTotals } from "@/lib/cart-store";
import { baht } from "@/lib/format";
import { CloseIcon, BagIcon } from "@/components/icons";
import { ProductImage } from "@/components/ui/product-image";
import { Button } from "@/components/ui/button";

const EASE = [0.32, 0.72, 0, 1] as const;

export function CartDrawer() {
  const router = useRouter();
  const open = useCart((s) => s.drawerOpen);
  const close = useCart((s) => s.closeDrawer);
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);

  const { subtotal, shipping, total } = cartTotals(lines);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  const goCheckout = () => {
    close();
    router.push("/checkout");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-[rgba(20,18,14,0.45)] backdrop-blur-[4px]"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[71] flex w-[430px] max-w-[92vw] flex-col bg-paper shadow-[-30px_0_60px_-20px_rgba(20,18,14,0.4)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: EASE }}
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-[var(--hairline)] px-7 py-[26px]">
              <h3 className="text-xl">Your Cart ({count})</h3>
              <button
                aria-label="Close cart"
                onClick={close}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full hover:bg-ink/[0.06]"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-2.5">
              {lines.length ? (
                lines.map((it) => (
                  <div
                    key={it.key}
                    className="flex gap-4 border-b border-[var(--hairline-2)] py-5"
                  >
                    <div className="relative h-[78px] w-[78px] flex-shrink-0 overflow-hidden rounded-[14px] bg-paper-2">
                      <ProductImage
                        src={it.product.img}
                        alt={it.product.name}
                        label={it.product.brand}
                        sizes="78px"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold leading-[1.3]">
                        {it.product.name}
                      </div>
                      <div className="mt-1 text-xs text-muted">
                        {it.product.brand} · {it.color} · {it.size}
                      </div>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-[var(--hairline)]">
                          <button
                            aria-label="Decrease quantity"
                            onClick={() => setQty(it.key, it.qty - 1)}
                            className="h-7 w-7 text-[15px] text-ink-soft"
                          >
                            −
                          </button>
                          <span className="w-[26px] text-center text-[13px] font-semibold">
                            {it.qty}
                          </span>
                          <button
                            aria-label="Increase quantity"
                            onClick={() => setQty(it.key, it.qty + 1)}
                            className="h-7 w-7 text-[15px] text-ink-soft"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex flex-col items-end gap-1.5">
                          <span className="text-sm font-semibold">
                            {baht(it.product.price * it.qty)}
                          </span>
                          <button
                            onClick={() => remove(it.key)}
                            className="cursor-pointer text-xs text-muted underline hover:text-rust"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-5 py-20 text-center text-muted">
                  <div className="mx-auto mb-[18px] w-fit text-[var(--hairline)]">
                    <BagIcon />
                  </div>
                  <p className="mt-1.5">Your cart is empty.</p>
                </div>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-[var(--hairline)] bg-paper-2 px-7 py-6">
                <div className="mb-2.5 flex justify-between text-sm text-ink-soft">
                  <span>Subtotal</span>
                  <span>{baht(subtotal)}</span>
                </div>
                <div className="mb-2.5 flex justify-between text-sm text-ink-soft">
                  <span>Shipping</span>
                  <span>{shipping ? baht(shipping) : "Free"}</span>
                </div>
                <div className="my-3.5 flex justify-between font-display text-[21px] font-semibold">
                  <span>Total</span>
                  <span>{baht(total)}</span>
                </div>
                <Button variant="ink" size="block" withArrow onClick={goCheckout}>
                  Checkout
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
