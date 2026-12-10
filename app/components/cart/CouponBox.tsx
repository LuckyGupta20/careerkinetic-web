"use client";

import { useState } from "react";
import { formatINR } from "@/app/data/products";
import type { CouponState } from "@/app/components/cart/useCoupon";

export default function CouponBox({ coupon, idSuffix }: { coupon: CouponState; idSuffix: string }) {
  const [value, setValue] = useState("");
  const id = `coupon-${idSuffix}`;

  if (coupon.applied) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-[12px] border border-teal bg-teal/10 px-4 py-3">
        <p className="max-w-none font-display text-[14px] leading-5 text-ink">
          Code <strong>{coupon.applied.code}</strong> applied · you save{" "}
          <strong>{formatINR(coupon.applied.discount)}</strong>
        </p>
        <button
          type="button"
          onClick={coupon.remove}
          className="shrink-0 font-display text-[13px] font-medium text-purple underline underline-offset-2 hover:opacity-75"
        >
          Remove
        </button>
      </div>
    );
  }

  const submit = () => {
    if (value.trim() && !coupon.loading) void coupon.apply(value);
  };

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-display text-[13px] font-medium leading-[18px] text-ink">
        Have a creator code?
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          value={value}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="Enter code"
          aria-invalid={coupon.error ? true : undefined}
          aria-describedby={coupon.error ? `${id}-error` : undefined}
          onChange={(e) => setValue(e.target.value.toUpperCase())}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              submit();
            }
          }}
        />
        <button
          type="button"
          onClick={submit}
          disabled={coupon.loading || !value.trim()}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full border border-purple px-6 font-display text-[14px] font-medium text-purple transition-colors hover:bg-mist"
        >
          {coupon.loading ? "Checking…" : "Apply"}
        </button>
      </div>
      {coupon.error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 max-w-none font-display text-[12px] leading-4 text-error">
          {coupon.error}
        </p>
      )}
    </div>
  );
}