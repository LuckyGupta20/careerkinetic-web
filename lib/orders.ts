import type { AddressParts } from "@/app/components/cart/address";
import { STRAPI_URL } from "@/lib/strapi";

export type CheckoutValues = {
  name: string;
  email: string;
  phone: string;
  altPhone: string;
  address: string;
  pincode: string;
  sameShipping: boolean;
  shipAddress: string;
  shipPincode: string;
  consent: boolean;
  addressParts?: AddressParts;
  shipParts?: AddressParts;
};

export type CheckoutAddress = {
  house: string;
  building?: string;
  street: string;
  area: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
};

export type CheckoutRequest = {
  items: { sku: string; qty: number }[];
  customer: { name: string; email: string; phone: string; altPhone?: string };
  billingAddress: CheckoutAddress;
  shippingAddress: CheckoutAddress;
  sameShipping: boolean;
  consent: boolean;
  couponCode?: string;
  couponSource?: "link" | "coupon";
};

export type CheckoutSession = {
  orderRef: string;
  razorpayOrderId: string;
  amount: number; // paise
  currency: string;
  keyId: string;
  prefill: { name: string; email: string; contact: string };
  breakdown: { subtotal: number; discountAmount?: number; gstTotal: number; total: number; couponCode?: string };
};

export type PaymentProof = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

export class OrderError extends Error {
  constructor(
    message: string,
    public code?: string,
    public fields?: Record<string, string>,
  ) {
    super(message);
  }
}

async function post<T>(path: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${STRAPI_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new OrderError("We couldn't reach the server. Check your connection and try again.", "NETWORK");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const e = data?.error;
    throw new OrderError(e?.message || "Something went wrong. Please try again.", e?.code, e?.fields);
  }
  return data as T;
}

/** Creates the order on the server (prices, coupon and GST are calculated there). */
export const createCheckout = (payload: CheckoutRequest) => post<CheckoutSession>("/api/checkout", payload);

/** Confirms a Razorpay payment. Safe to call more than once. */
export const verifyPayment = (p: PaymentProof & { orderRef: string }) =>
  post<{ orderRef: string; status: string; total: number; currency: string }>("/api/checkout/verify", {
    orderRef: p.orderRef,
    razorpay_order_id: p.razorpay_order_id,
    razorpay_payment_id: p.razorpay_payment_id,
    razorpay_signature: p.razorpay_signature,
  });