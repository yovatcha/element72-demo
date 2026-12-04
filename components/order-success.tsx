"use client";

import { motion } from "framer-motion";
import { useCart } from "@/lib/cart-store";
import { useHasMounted } from "@/lib/use-has-mounted";
import { baht } from "@/lib/format";
import { PageLoading } from "@/components/page-loading";
import { Button } from "@/components/ui/button";
import { CheckIcon, BagIcon } from "@/components/icons";

export function OrderSuccess() {
  const mounted = useHasMounted();
  const lastOrder = useCart((s) => s.lastOrder);

  if (!mounted) {
    return <PageLoading variant="confirmation" />;
  }

  if (!lastOrder) {
    return (
      <div className="wrap pb-[120px] pt-[170px] text-center text-muted">
        <div className="mx-auto mb-[18px] w-fit text-[var(--hairline)]">
          <BagIcon />
        </div>
        <p>No recent order to show.</p>
        <Button href="/shop" variant="ink" withArrow className="mt-5">
          Start shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="wrap mx-auto max-w-[620px] pb-[120px] pt-[170px] text-center">
      <motion.div
        className="mx-auto mb-[30px] flex h-[84px] w-[84px] items-center justify-center rounded-full bg-olive text-cream"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.1, 1], opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
      >
        <CheckIcon />
      </motion.div>
      <h1 className="mb-4 text-[clamp(2.2rem,4vw,3rem)]">Demo order complete</h1>
      <p className="mb-2 text-base text-muted">
        This completes the prototype purchase flow. No order was sent, no email was delivered and no payment was collected.
      </p>
      <div className="my-[34px] mt-[22px] inline-block rounded-full border border-[var(--hairline)] bg-paper-2 px-[26px] py-3 font-display text-[18px] font-semibold">
        Order {lastOrder.no} · {baht(lastOrder.total)}
      </div>
      <div className="flex flex-wrap justify-center gap-3.5">
        <Button href="/" variant="ink" size="lg" withArrow>
          Back to home
        </Button>
        <Button href="/shop" variant="ghost">
          Keep shopping
        </Button>
      </div>
    </div>
  );
}
