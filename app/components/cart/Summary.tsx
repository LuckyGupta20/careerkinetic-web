import Image from "next/image";
import type { Line } from "@/app/components/cart/useCartLines";
import { SHIPPING_FEE, formatINR } from "@/app/data/products";

export function SummaryLines({
  itemCount,
  subtotal,
  total,
  discount = 0,
  couponCode,
}: {
  itemCount: number;
  subtotal: number;
  total: number; // amount payable (already net of any discount)
  discount?: number;
  couponCode?: string;
}) {
  return (
    <>
      <dl className="grid gap-3 text-[15px] leading-6 text-ink">
        <div className="flex justify-between gap-4">
          <dt>
            Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
          </dt>
          <dd className="font-medium">{formatINR(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between gap-4 text-teal-deep">
            <dt>Discount{couponCode ? ` (${couponCode})` : ""}</dt>
            <dd className="font-medium">−{formatINR(discount)}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt>Shipping</dt>
          <dd className="font-medium">
            {SHIPPING_FEE === 0 ? "Free" : formatINR(SHIPPING_FEE)}
          </dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-border pt-3 font-display text-[18px] font-bold">
          <dt>Total</dt>
          <dd>{formatINR(total)}</dd>
        </div>
      </dl>
      <p className="mt-2 max-w-none text-[12px] leading-4 text-ink-muted italic">
        Prices exclude GST.
      </p>
    </>
  );
}

// Read-only list of what is being ordered (checkout page)
export function OrderLines({ lines }: { lines: Line[] }) {
  return (
    <ul className="grid list-none gap-3">
      {lines.map((l) => (
        <li key={`${l.id}-${l.planKey}`} className="flex items-center gap-3">
          <Image
            src={l.product.image}
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-[8px] object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="max-w-none font-display text-[14px] font-bold leading-5 text-ink">
              {l.product.title} {l.planKey === "pro" ? "Pro" : "Lite"}
            </p>
            <p className="max-w-none text-[12px] leading-4 text-ink/70">Qty {l.qty}</p>
          </div>
          <p className="shrink-0 font-display text-[14px] font-bold text-ink">
            {formatINR(l.plan.price * l.qty)}
          </p>
        </li>
      ))}
    </ul>
  );
}