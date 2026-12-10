"use client";

import { useCart } from "@/app/components/cart/CartContext";
import {
  CATALOG,
  SHIPPING_FEE,
  type Plan,
  type PlanKey,
  type Product,
} from "@/app/data/products";

export type Line = {
  id: string;
  qty: number;
  planKey: PlanKey;
  product: Product;
  plan: Plan;
};

export function useCartLines() {
  const { items, hydrated } = useCart();

  // Ignore lines that are no longer in the catalog (e.g. stale saved carts)
  const lines: Line[] = items.flatMap((l) => {
    const product = CATALOG[l.id];
    const planKey = l.plan as PlanKey;
    const plan = product?.plans[planKey];
    return product && plan
      ? [{ id: l.id, qty: l.qty, planKey, product, plan }]
      : [];
  });

  const itemCount = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.plan.price * l.qty, 0);
  const total = subtotal + SHIPPING_FEE;

  return { lines, itemCount, subtotal, total, hydrated };
}