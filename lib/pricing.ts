// SERVER ONLY. Prices every cart line from the catalog so browser-sent prices are never trusted.
import { CATALOG, type PlanKey } from "@/app/data/products";

const MAX_QTY = 10;

export type PricedItem = { id: string; plan: string; qty: number; unitPrice: number };

export function priceItems(raw: unknown): { items: PricedItem[]; subtotal: number } | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const items: PricedItem[] = [];
  for (const r of raw as Record<string, unknown>[]) {
    const plan = CATALOG[String(r?.id)]?.plans[r?.plan as PlanKey];
    if (!plan) return null;
    const qty = Math.min(MAX_QTY, Math.max(1, Math.floor(Number(r.qty)) || 1));
    items.push({ id: String(r.id), plan: String(r.plan), qty, unitPrice: plan.price });
  }
  return { items, subtotal: items.reduce((s, i) => s + i.unitPrice * i.qty, 0) };
}