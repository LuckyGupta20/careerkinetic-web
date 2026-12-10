"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/components/cart/CartContext";
import CheckoutForm from "@/app/components/cart/CheckoutForm";
import CouponBox from "@/app/components/cart/CouponBox";
import Steps from "@/app/components/cart/Steps";
import { OrderLines, SummaryLines } from "@/app/components/cart/Summary";
import { CART_PATH, card, primaryBtn } from "@/app/components/cart/shared";
import { useCartLines } from "@/app/components/cart/useCartLines";
import { useCoupon } from "@/app/components/cart/useCoupon";
import { formatINR } from "@/app/data/products";
import { buildCheckoutRequest } from "@/lib/checkout-payload";
import { OrderError, createCheckout, verifyPayment, type CheckoutSession, type CheckoutValues } from "@/lib/orders";
import { openRazorpay } from "@/lib/razorpay-checkout";

const FORM_ID = "checkout-form";

export default function CheckoutPage() {
  const router = useRouter();
  const { clear } = useCart();
  const { lines, itemCount, subtotal, total, hydrated } = useCartLines();
  const coupon = useCoupon(lines, hydrated);

  // Preview only (before GST). The server calculates the real amount, including GST.
  const payable = Math.max(0, total - coupon.discount);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ orderRef: string; total: number } | null>(null);
  const [session, setSession] = useState<{ data: CheckoutSession; key: string } | null>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);

  // Nothing to check out: go back to the cart
  useEffect(() => {
    if (hydrated && lines.length === 0 && !done && !session) router.replace(CART_PATH);
  }, [hydrated, lines.length, done, session, router]);

  async function openPayment(s: CheckoutSession) {
    setError("");
    setSubmitting(true);
    try {
      await openRazorpay(s, {
        onSuccess: async (proof) => {
          try {
            const v = await verifyPayment({ orderRef: s.orderRef, ...proof });
            clear();
            setDone({ orderRef: v.orderRef, total: v.total });
            window.scrollTo({ top: 0 });
          } catch {
            setError(
              `We received your payment but couldn't confirm it yet. Please don't pay again. Your reference is ${s.orderRef}, and we'll confirm by email.`,
            );
          } finally {
            setSubmitting(false);
          }
        },
        onDismiss: () => {
          setSubmitting(false);
          setError("The payment wasn't completed. Your order is saved, so you can try again.");
        },
        onFailed: (message) => setError(message),
      });
    } catch {
      setSubmitting(false);
      setError("We couldn't open the payment window. Please try again.");
    }
  }

  async function handleValid(customer: CheckoutValues) {
    const payload = buildCheckoutRequest(customer, lines, coupon.applied?.code, coupon.applied?.source);
    const key = JSON.stringify(payload);

    // Same details as the order already created: reopen payment instead of creating a duplicate.
    if (session && session.key === key) {
      void openPayment(session.data);
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const data = await createCheckout(payload);
      setSession({ data, key });
      await openPayment(data);
    } catch (e) {
      if (e instanceof OrderError) {
        if (e.code === "INVALID_COUPON") coupon.remove();
        setError(e.message);
      } else {
        setError("We couldn't place your order. Check your connection and try again.");
      }
      setSubmitting(false);
    }
  }

  /* ---------- Confirmation ---------- */
  if (done) {
    return (
      <>
        <Steps current={3} />
        <div className={`${card} mx-auto max-w-[560px] text-center`}>
          <h1 className="font-display text-[28px] font-bold leading-9 text-ink">Payment received</h1>
          <p className="mx-auto mt-3 text-[15px] leading-6 text-ink/80">
            Thank you! Your reference is <strong>{done.orderRef}</strong>. You paid{" "}
            <strong>{formatINR(done.total)}</strong>. Keep the reference handy if you need to contact us about this order.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-purple px-7 font-display text-[16px] font-medium text-white transition-[filter] hover:brightness-110"
          >
            Back to home
          </Link>
        </div>
      </>
    );
  }

  /* ---------- Loading, or redirecting because the cart is empty ---------- */
  if (!hydrated || lines.length === 0) {
    return (
      <div className="grid gap-4" aria-busy="true">
        <div className="h-9 w-48 animate-pulse rounded-lg bg-border" />
        <div className="h-64 animate-pulse rounded-[16px] bg-mist" />
      </div>
    );
  }

  const placeOrder = (
    <button type="submit" form={FORM_ID} disabled={submitting} className={primaryBtn}>
      {submitting ? "Opening payment…" : session ? "Pay now" : "Place order"}
    </button>
  );

  const errorText = error && (
    <p role="alert" className="mt-4 max-w-none font-display text-[13px] leading-5 text-error">
      {error}
    </p>
  );

  const summaryLines = (
    <SummaryLines
      itemCount={itemCount}
      subtotal={subtotal}
      total={payable}
      discount={coupon.discount}
      couponCode={coupon.applied?.code}
    />
  );

  return (
    <>
      <Steps current={1} cartHref={CART_PATH} />

      <Link
        href={CART_PATH}
        className="mb-4 inline-flex items-center gap-2 font-display text-[14px] font-medium text-purple transition-colors hover:opacity-75"
      >
        <span aria-hidden="true">←</span>
        Back to cart
      </Link>

      <h1 className="font-display text-[30px] font-bold leading-9 text-ink md:text-[40px] md:leading-[48px]">
        Checkout
      </h1>

      {/* Mobile: collapsible summary above the form */}
      <div className={`${card} mt-6 lg:hidden`}>
        <button
          type="button"
          onClick={() => setSummaryOpen((o) => !o)}
          aria-expanded={summaryOpen}
          aria-controls="mobile-summary"
          className="flex w-full items-center justify-between gap-3 text-left"
        >
          <span className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink">
            {summaryOpen ? "Hide order summary" : "Show order summary"}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={`transition-transform ${summaryOpen ? "rotate-180" : ""}`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
          <span className="font-display text-[16px] font-bold text-ink">{formatINR(payable)}</span>
        </button>
        {summaryOpen && (
          <div id="mobile-summary" className="mt-4 grid gap-4 border-t border-border pt-4">
            <OrderLines lines={lines} />
            <CouponBox coupon={coupon} idSuffix="m" />
            {summaryLines}
          </div>
        )}
      </div>

      <div className="mt-6 grid items-start gap-6 md:gap-8 lg:grid-cols-[1fr_380px]">
        <section className={card} aria-labelledby="delivery-heading">
          <h2 id="delivery-heading" className="mb-5 font-display text-[22px] font-bold leading-7 text-ink">
            Delivery details
          </h2>
          <CheckoutForm formId={FORM_ID} onValid={handleValid} />

          {/* Mobile: place order under the form */}
          <div className="mt-6 lg:hidden">
            {placeOrder}
            {errorText}
          </div>
        </section>

        {/* Desktop: full summary beside the form */}
        <aside
          className={`${card} hidden lg:sticky lg:top-[124px] lg:block`}
          aria-labelledby="summary-heading"
        >
          <h2 id="summary-heading" className="mb-5 font-display text-[22px] font-bold leading-7 text-ink">
            Order summary
          </h2>
          <OrderLines lines={lines} />
          <div className="mt-5 border-t border-border pt-5">
            <CouponBox coupon={coupon} idSuffix="d" />
          </div>
          <div className="mt-5 border-t border-border pt-5">{summaryLines}</div>
          <div className="mt-5">
            {placeOrder}
            {errorText}
          </div>
        </aside>
      </div>
    </>
  );
}