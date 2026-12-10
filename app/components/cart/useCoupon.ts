"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Line } from "@/app/components/cart/useCartLines";
import { clearReferralCookie, getReferralCookie } from "@/lib/referral";

export type AppliedCoupon = { code: string; discount: number; source: "link" | "coupon" };

export function useCoupon(lines: Line[], ready: boolean) {
  const [applied, setApplied] = useState<AppliedCoupon | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const linesRef = useRef(lines);
  const appliedRef = useRef(applied);
  const autoTried = useRef(false);
  useEffect(() => {
    linesRef.current = lines;
    appliedRef.current = applied;
  });

  // Changes whenever the cart contents change
  const sig = lines.map((l) => `${l.id}:${l.planKey}:${l.qty}`).join("|");

  const check = useCallback(async (code: string, source: "link" | "coupon") => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/referral/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          items: linesRef.current.map((l) => ({ id: l.id, plan: l.planKey, qty: l.qty })),
        }),
      });
      const d = await res.json().catch(() => null);
      if (res.ok && d?.valid) {
        setApplied({ code: d.couponCode, discount: d.discountAmount, source });
        return true;
      }
      setApplied(null);
      setError(d?.message || "That code isn't valid.");
      return false;
    } catch {
      setError("We couldn't check the code. Try again.");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Apply the code from a creator link once, and re-check an applied code if the cart changes
  useEffect(() => {
    if (!ready || !sig) return;
    const current = appliedRef.current;
    if (current) {
      void check(current.code, current.source);
      return;
    }
    if (!autoTried.current) {
      autoTried.current = true;
      const fromLink = getReferralCookie();
      if (fromLink) void check(fromLink, "link").then((ok) => ok || setError(""));
    }
  }, [sig, ready, check]);

  const apply = useCallback((code: string) => check(code.trim(), "coupon"), [check]);

  const remove = useCallback(() => {
    setApplied(null);
    setError("");
    clearReferralCookie();
  }, []);

  return { applied, discount: applied?.discount ?? 0, error, loading, apply, remove };
}

export type CouponState = ReturnType<typeof useCoupon>;