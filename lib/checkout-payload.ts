import type { Line } from "@/app/components/cart/useCartLines";
import type { CheckoutAddress, CheckoutRequest, CheckoutValues } from "@/lib/orders";

type Parts = Record<string, string | undefined>;
const t = (v?: string) => (v ?? "").trim();
const opt = (v?: string) => (t(v) ? t(v) : undefined);

// Field names follow app/components/cart/address.ts. If one differs, the server's
// error names the exact field that is missing.
function toAddress(parts: unknown): CheckoutAddress {
  const p = (parts ?? {}) as Parts;
  return {
    house: t(p.house),
    building: opt(p.building),
    street: t(p.street),
    area: t(p.area),
    landmark: opt(p.landmark),
    city: t(p.city),
    state: t(p.state),
    pincode: t(p.pincode),
  };
}

export function buildCheckoutRequest(
  customer: CheckoutValues,
  lines: Line[],
  couponCode?: string,
  couponSource?: "link" | "coupon",
): CheckoutRequest {
  const billingAddress = toAddress(customer.addressParts);
  return {
    // The CMS product sku is "<kit>-<plan>", e.g. "muscle-lite"
    items: lines.map((l) => ({ sku: `${l.id}-${l.planKey}`, qty: l.qty })),
    customer: {
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      altPhone: customer.altPhone || undefined,
    },
    billingAddress,
    shippingAddress: customer.sameShipping ? billingAddress : toAddress(customer.shipParts),
    sameShipping: customer.sameShipping,
    consent: customer.consent,
    couponCode,
    couponSource,
  };
}