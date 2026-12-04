"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart, cartTotals } from "@/lib/cart-store";
import { useHasMounted } from "@/lib/use-has-mounted";
import { baht } from "@/lib/format";
import { PageLoading } from "@/components/page-loading";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ui/product-image";
import { BagIcon } from "@/components/icons";

type Pay = "promptpay" | "card" | "cod";

export function CheckoutForm() {
  const router = useRouter();
  const mounted = useHasMounted();
  const [delivery, setDelivery] = useState("standard");
  const [pay, setPay] = useState<Pay>("promptpay");
  const lines = useCart((s) => s.lines);
  const placeOrder = useCart((s) => s.placeOrder);

  const { subtotal, shipping: standardShipping } = cartTotals(lines);
  const shipping = delivery === "express" ? 180 : standardShipping;
  const total = subtotal + shipping;

  const handlePlaceOrder = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    placeOrder(total);
    router.push("/order/success");
  };

  // Avoid hydration mismatch — cart state is client-only.
  if (!mounted) {
    return <PageLoading variant="checkout" />;
  }

  if (!lines.length) {
    return (
      <div className="wrap pb-[90px] pt-[130px] text-center">
        <div className="py-20 text-muted">
          <div className="mx-auto mb-[18px] w-fit text-[var(--hairline)]">
            <BagIcon />
          </div>
          <p>Your cart is empty.</p>
          <Button href="/shop" variant="ink" withArrow className="mt-5">
            Start shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handlePlaceOrder} className="wrap pb-[90px] pt-[130px]">
      <div className="mb-5 flex items-center gap-2 text-[13px] text-muted">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span>/</span>
        <b className="font-medium text-ink">Checkout</b>
      </div>
      <h2 className="mb-10 text-[clamp(2rem,4vw,3rem)]">Checkout</h2>

      <div className="grid items-start gap-[50px] lg:grid-cols-[1.3fr_0.7fr]">
        {/* Form */}
        <div>
          <Card num={1} title="Contact">
            <Field label="Email address">
              <input
                type="email"
                placeholder="you@email.com"
                required
                className={inputCls}
              />
            </Field>
            <Field label="Phone number">
              <input required type="tel" pattern="[+0-9 ()-]{8,20}" placeholder="Phone number" className={inputCls} />
            </Field>
          </Card>

          <Card num={2} title="Shipping address">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <Field label="First name">
                <input required placeholder="First name" className={inputCls} />
              </Field>
              <Field label="Last name">
                <input required placeholder="Last name" className={inputCls} />
              </Field>
            </div>
            <Field label="Address">
              <input required placeholder="House no., street, building" className={inputCls} />
            </Field>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <Field label="District">
                <input required placeholder="District" className={inputCls} />
              </Field>
              <Field label="Province">
                <input required placeholder="Bangkok" className={inputCls} />
              </Field>
              <Field label="Postal code">
                <input required inputMode="numeric" pattern="[0-9]{5}" placeholder="Postal code" className={inputCls} />
              </Field>
            </div>
          </Card>

          <Card num={3} title="Delivery — illustrative rates">
            <PayOpt active={delivery === "standard"} onClick={() => setDelivery("standard")}>
              <div>
                <div className="text-[14.5px] font-semibold">
                  Standard — demo delivery
                </div>
                <div className="mt-0.5 text-[12.5px] text-muted">2–4 business days</div>
              </div>
              <span className={tagCls}>{shipping ? baht(shipping) : "FREE"}</span>
            </PayOpt>
            <PayOpt active={delivery === "express"} onClick={() => setDelivery("express")}>
              <div>
                <div className="text-[14.5px] font-semibold">
                  Express — next day (BKK metro)
                </div>
                <div className="mt-0.5 text-[12.5px] text-muted">Order before 2pm</div>
              </div>
              <span className={tagCls}>฿180</span>
            </PayOpt>
          </Card>

          <Card num={4} title="Payment">
            <PayOpt active={pay === "promptpay"} onClick={() => setPay("promptpay")}>
              <div>
                <div className="text-[14.5px] font-semibold">PromptPay QR</div>
                <div className="mt-0.5 text-[12.5px] text-muted">
                  Scan with any Thai banking app
                </div>
              </div>
              <span className={tagCls}>Popular</span>
            </PayOpt>
            {pay === "promptpay" && (
              <div className="mt-1.5 flex items-center gap-5 rounded-[14px] border border-dashed border-[var(--hairline)] bg-cream p-[22px]">
                <div
                  className="h-24 w-24 flex-shrink-0 rounded-[10px]"
                  style={{
                    background:
                      "repeating-conic-gradient(var(--color-ink) 0% 25%, transparent 0% 50%) 0 0/16px 16px",
                  }}
                />
                <div>
                  <div className="mb-1.5 font-semibold">Demo total {baht(total)}</div>
                  <div className="text-[13px] text-muted">
                    Preview only. No QR payment is generated and no payment is collected.
                  </div>
                </div>
              </div>
            )}
            <PayOpt active={pay === "card"} onClick={() => setPay("card")}>
              <div>
                <div className="text-[14.5px] font-semibold">Credit / Debit card</div>
                <div className="mt-0.5 text-[12.5px] text-muted">
                  Visa, Mastercard, JCB — demo selection
                </div>
              </div>
            </PayOpt>
            <PayOpt active={pay === "cod"} onClick={() => setPay("cod")}>
              <div>
                <div className="text-[14.5px] font-semibold">Cash on Delivery</div>
                <div className="mt-0.5 text-[12.5px] text-muted">
                  Pay when your order arrives
                </div>
              </div>
            </PayOpt>
          </Card>
        </div>

        {/* Summary */}
        <div className="rounded-[24px] bg-ink p-[30px] text-cream lg:sticky lg:top-[110px]">
          <h3 className="mb-[22px] text-[18px]">Order Summary</h3>
          {lines.map((it) => (
            <div key={it.key} className="flex gap-3.5 border-b border-cream/[0.12] py-3.5">
              <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-[11px] bg-cream/[0.08]">
                <ProductImage src={it.product.img} alt={it.product.name} label={it.product.brand} sizes="56px" />
                <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rust text-[11px] font-bold">
                  {it.qty}
                </span>
              </div>
              <div className="flex-1">
                <div className="text-[13px] font-semibold leading-[1.3]">{it.product.name}</div>
                <div className="mt-[3px] text-[11.5px] text-cream/55">
                  {it.color} · {it.size}
                </div>
              </div>
              <div className="whitespace-nowrap text-[13.5px] font-semibold">
                {baht(it.product.price * it.qty)}
              </div>
            </div>
          ))}
          <div className="mt-[18px] flex justify-between text-sm text-cream/[0.78]">
            <span>Subtotal</span>
            <span>{baht(subtotal)}</span>
          </div>
          <div className="my-3 flex justify-between text-sm text-cream/[0.78]">
            <span>Shipping</span>
            <span>{shipping ? baht(shipping) : "Free"}</span>
          </div>
          <div className="my-[18px] flex justify-between border-t border-cream/15 pt-[18px] font-display text-[23px] font-semibold">
            <span>Total</span>
            <span>{baht(total)}</span>
          </div>
          <Button variant="rust" size="block" withArrow type="submit">
            Place Demo Order
          </Button>
          <p className="mt-3.5 text-center text-xs text-cream/50">
            Secure checkout · This is a concept demo — no payment is taken.
          </p>
        </div>
      </div>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border border-[var(--hairline)] bg-cream px-[15px] py-[13px] font-sans text-[14.5px] transition-colors duration-300 focus:border-olive focus:outline-none";
const tagCls =
  "ml-auto rounded-full bg-olive/10 px-2.5 py-[5px] text-[11px] font-semibold text-olive";

function Card({
  num,
  title,
  children,
}: {
  num: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-[22px] rounded-[22px] border border-[var(--hairline)] bg-white/45 p-[30px]">
      <h3 className="mb-[22px] flex items-center gap-3 text-[17px]">
        <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-ink font-sans text-[13px] text-cream">
          {num}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="mb-4 block">
      <span className="mb-[7px] block text-xs font-semibold tracking-[0.04em] text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}

function PayOpt({
  active = false,
  onClick,
  children,
}: {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={`mb-3 flex w-full items-center gap-3.5 rounded-[14px] text-left border p-[16px_18px] transition-all duration-[350ms] ease-brand ${
        onClick ? "cursor-pointer" : ""
      } ${active ? "border-olive bg-olive/5" : "border-[var(--hairline)]"}`}
    >
      <span
        className={`relative h-[19px] w-[19px] flex-shrink-0 rounded-full border-[1.5px] ${
          active ? "border-olive" : "border-[var(--hairline)]"
        }`}
      >
        {active && <span className="absolute inset-[4px] rounded-full bg-olive" />}
      </span>
      {children}
    </button>
  );
}
