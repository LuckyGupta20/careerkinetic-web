import type { CheckoutSession, PaymentProof } from "@/lib/orders";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (r: { error?: { description?: string } }) => void) => void;
    };
  }
}

const SRC = "https://checkout.razorpay.com/v1/checkout.js";
let loading: Promise<void> | null = null;

function loadScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.Razorpay) return Promise.resolve();
  if (!loading) {
    loading = new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SRC;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => {
        loading = null;
        reject(new Error("Razorpay failed to load"));
      };
      document.body.appendChild(s);
    });
  }
  return loading;
}

export async function openRazorpay(
  s: CheckoutSession,
  handlers: {
    onSuccess: (proof: PaymentProof) => void;
    onDismiss: () => void;
    onFailed: (message: string) => void;
  },
): Promise<void> {
  await loadScript();
  if (!window.Razorpay) throw new Error("Razorpay unavailable");
  const rzp = new window.Razorpay({
    key: s.keyId,
    amount: s.amount,
    currency: s.currency,
    order_id: s.razorpayOrderId,
    name: "MyBodyQode",
    description: `Order ${s.orderRef}`,
    prefill: s.prefill,
    theme: { color: "#8f4fc8" },
    handler: (r: PaymentProof) => handlers.onSuccess(r),
    modal: { ondismiss: () => handlers.onDismiss() },
  });
  rzp.on("payment.failed", (r) => handlers.onFailed(r?.error?.description || "The payment failed. Please try again."));
  rzp.open();
}