"use client";

import Link from "next/link";
import { useCart } from "@/app/components/cart/CartContext";
import LineItem from "@/app/components/cart/LineItem";
import Recommendations from "@/app/components/cart/Recommendations";
import Steps from "@/app/components/cart/Steps";
import { SummaryLines } from "@/app/components/cart/Summary";
import { CHECKOUT_PATH, card } from "@/app/components/cart/shared";
import { useCartLines } from "@/app/components/cart/useCartLines";
import { formatINR } from "@/app/data/products";

const proceedBtn =
  "inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-purple px-7 font-display text-[16px] font-medium text-white transition-[filter] hover:brightness-110";

export default function CartPage() {
  const { setQty, removeItem, clear, changePlan } = useCart();
  const { lines, itemCount, subtotal, total, hydrated } = useCartLines();

  if (!hydrated) {
    return (
      <div className="grid gap-4" aria-busy="true">
        <div className="h-9 w-48 animate-pulse rounded-lg bg-border" />
        <div className="h-32 animate-pulse rounded-[16px] bg-mist" />
        <div className="h-32 animate-pulse rounded-[16px] bg-mist" />
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className={`${card} mx-auto max-w-[560px] text-center`}>
        <h1 className="font-display text-[28px] font-bold leading-9 text-ink">
          Your cart is empty
        </h1>
        <p className="mx-auto mt-3 text-[15px] leading-6 text-ink/80">
          Pick a test kit to get started.
        </p>
        <Link
          href="/#test-kits"
          className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-purple px-7 font-display text-[16px] font-medium text-white transition-[filter] hover:brightness-110"
        >
          Browse test kits
        </Link>
      </div>
    );
  }

  return (
    <>
      <Steps current={0} />

      <div className="flex items-end justify-between gap-4">
        <h1 className="font-display text-[30px] font-bold leading-9 text-ink md:text-[40px] md:leading-[48px]">
          Your cart
        </h1>
        <button
          type="button"
          onClick={clear}
          className="shrink-0 font-display text-[14px] font-medium text-ink/70 underline underline-offset-4 transition-colors hover:text-purple"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-6 grid items-start gap-6 md:mt-8 md:gap-8 lg:grid-cols-[1fr_380px]">
        <div className="grid min-w-0 gap-8 md:gap-10">
          <ul className="grid list-none gap-4">
            {lines.map((l) => (
              <LineItem
                key={`${l.id}-${l.planKey}`}
                line={l}
                onQty={(q) => setQty(l.id, l.planKey, q)}
                onRemove={() => removeItem(l.id, l.planKey)}
                onUpgrade={() => changePlan(l.id, "lite", "pro")}
              />
            ))}
          </ul>

          <Recommendations />
        </div>

        {/* Desktop summary */}
        <aside
          className={`${card} hidden lg:sticky lg:top-[124px] lg:block`}
          aria-labelledby="summary-heading"
        >
          <h2 id="summary-heading" className="mb-5 font-display text-[22px] font-bold leading-7 text-ink">
            Order summary
          </h2>
          <SummaryLines itemCount={itemCount} subtotal={subtotal} total={total} />
          <Link href={CHECKOUT_PATH} className={`${proceedBtn} mt-5`}>
            Proceed to checkout
          </Link>
        </aside>
      </div>

      {/* Mobile: summary at the end of the page + a bar that stays on screen */}
      <section className={`${card} mt-6 lg:hidden`} aria-label="Order summary">
        <h2 className="mb-4 font-display text-[20px] font-bold leading-7 text-ink">
          Order summary
        </h2>
        <SummaryLines itemCount={itemCount} subtotal={subtotal} total={total} />
      </section>

      <div className="sticky bottom-0 z-40 -mx-5 mt-6 flex items-center gap-4 border-t border-border bg-white px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="shrink-0">
          <p className="max-w-none text-[12px] leading-4 text-ink/70">Total</p>
          <p className="max-w-none font-display text-[18px] font-bold leading-6 text-ink">
            {formatINR(total)}
          </p>
        </div>
        <Link href={CHECKOUT_PATH} className={proceedBtn}>
          Proceed to checkout
        </Link>
      </div>
    </>
  );
}