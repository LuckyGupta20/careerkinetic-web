"use client";

import Link from "next/link";
import { useEffect, useState, type ChangeEvent } from "react";
import type { CheckoutValues } from "@/lib/orders";
import AddressFields from "./AddressFields";
import {
  ADDRESS_FIELD_ORDER,
  emptyAddress,
  formatAddress,
  validateAddress,
  type AddressParts,
} from "./address";

type Key = keyof CheckoutValues;
type Errors = Partial<Record<Key, string>>;

const STORAGE_KEY = "mbq-checkout";

// Address, pincode and shipping address are handled by <AddressFields />
// (see `billing` and `shipping` below), so they are not in this list.
const FIELD_ORDER: Key[] = ["name", "email", "phone", "altPhone"];

const TEXT_KEYS: Key[] = ["name", "email", "phone", "altPhone"];

const EMPTY: CheckoutValues = {
  name: "",
  email: "",
  phone: "",
  altPhone: "",
  address: "",
  pincode: "",
  sameShipping: true,
  shipAddress: "",
  shipPincode: "",
  consent: false,
};

const PHONE_RE = /^[6-9]\d{9}$/; // Indian mobile number
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: CheckoutValues): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (!PHONE_RE.test(v.phone)) e.phone = "Enter a 10-digit mobile number.";
  if (v.altPhone && !PHONE_RE.test(v.altPhone))
    e.altPhone = "Enter a 10-digit mobile number, or leave this blank.";
  else if (v.altPhone && v.altPhone === v.phone)
    e.altPhone = "Use a different number from your main phone.";
  if (!v.consent) e.consent = "Accept the terms and consent to continue.";
  return e;
}

// Turns saved JSON back into address parts (ignores anything that isn't text)
function toParts(raw: unknown): AddressParts | null {
  if (!raw || typeof raw !== "object") return null;
  const source = raw as Record<string, unknown>;
  const out: AddressParts = { ...emptyAddress };
  for (const k of Object.keys(emptyAddress) as (keyof AddressParts)[]) {
    const v = source[k];
    if (typeof v === "string") out[k] = v;
  }
  return out;
}

function trimParts(a: AddressParts): AddressParts {
  const out = { ...a };
  for (const k of Object.keys(out) as (keyof AddressParts)[]) out[k] = out[k].trim();
  return out;
}

type FieldProps = {
  id: Key;
  label: string;
  value: string;
  error?: string;
  optional?: boolean;
  multiline?: boolean;
  type?: string;
  inputMode?: "numeric" | "tel" | "email" | "text";
  autoComplete?: string;
  maxLength?: number;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: () => void;
  className?: string;
};

function Field({
  id,
  label,
  value,
  error,
  optional,
  multiline,
  className = "",
  ...rest
}: FieldProps) {
  const describedBy = error ? `${id}-error` : undefined;
  const shared = {
    id,
    name: id,
    value,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    ...rest,
  };

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block font-display text-[13px] font-medium leading-[18px] text-ink"
      >
        {label}
        {optional && <span className="font-normal text-ink/60"> (optional)</span>}
      </label>
      {multiline ? (
        <textarea {...shared} rows={3} className="min-h-[96px]" />
      ) : (
        <input {...shared} />
      )}
      {error && (
        <p
          id={describedBy}
          className="mt-1.5 max-w-none font-display text-[12px] leading-4 text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const checkbox =
  "h-5 w-5 shrink-0 cursor-pointer rounded-[6px] p-0 accent-purple";

const legalLink =
  "font-medium text-purple underline underline-offset-2 hover:opacity-75";

export default function CheckoutForm({
  formId,
  onValid,
}: {
  formId: string;
  onValid: (values: CheckoutValues) => void;
}) {
  const [values, setValues] = useState<CheckoutValues>(EMPTY);
  const [billing, setBilling] = useState<AddressParts>(emptyAddress);
  const [shipping, setShipping] = useState<AddressParts>(emptyAddress);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [remember, setRemember] = useState(true);

  // Prefill saved details after mount (consent is never saved)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<CheckoutValues> | null;
      if (!saved || typeof saved !== "object") return;
      setValues((prev) => {
        const next = { ...prev };
        for (const k of TEXT_KEYS) {
          const v = saved[k];
          if (typeof v === "string") (next[k] as string) = v;
        }
        if (typeof saved.sameShipping === "boolean")
          next.sameShipping = saved.sameShipping;
        return next;
      });
      // Details saved before the pincode lookup existed have no address
      // parts, so the customer simply enters the address again.
      const savedBilling = toParts(saved.addressParts);
      if (savedBilling) setBilling(savedBilling);
      const savedShipping = toParts(saved.shipParts);
      if (savedShipping) setShipping(savedShipping);
    } catch {}
  }, []);

  const errors = validate(values);
  const billingErrors = validateAddress(billing);
  const shippingErrors = values.sameShipping ? {} : validateAddress(shipping);
  const show = (k: Key) => (submitted || touched[k] ? errors[k] : undefined);

  const bind = (k: Key, clean: (s: string) => string = (s) => s) => ({
    id: k,
    value: values[k] as string,
    error: show(k),
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((p) => ({ ...p, [k]: clean(e.target.value) })),
    onBlur: () => setTouched((p) => ({ ...p, [k]: true })),
  });

  const digits = (max: number) => (s: string) => s.replace(/\D/g, "").slice(0, max);

  // Id of the first field with an error, in the order they appear on screen
  const firstErrorId = (): string | null => {
    const main = FIELD_ORDER.find((k) => errors[k]);
    if (main) return main;
    const bill = ADDRESS_FIELD_ORDER.find((f) => billingErrors[f]);
    if (bill) return `bill-${bill}`;
    if (!values.sameShipping) {
      const ship = ADDRESS_FIELD_ORDER.find((f) => shippingErrors[f]);
      if (ship) return `ship-${ship}`;
    }
    return errors.consent ? "consent" : null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const first = firstErrorId();
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }

    const billingParts = trimParts(billing);
    const shippingParts = trimParts(shipping);
    const clean: CheckoutValues = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      // Same one-line fields as before, built from the address parts
      address: formatAddress(billingParts),
      pincode: billingParts.pincode,
      shipAddress: values.sameShipping ? "" : formatAddress(shippingParts),
      shipPincode: values.sameShipping ? "" : shippingParts.pincode,
      // Separate parts (house, street, area...) for couriers
      addressParts: billingParts,
      shipParts: values.sameShipping ? undefined : shippingParts,
    };

    try {
      if (remember) {
        const saved: Partial<CheckoutValues> = { ...clean };
        delete saved.consent;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {}

    onValid(clean);
  };

  const consentError = show("consent");

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-5 sm:grid-cols-2"
    >
      <Field {...bind("name")} label="Full name" autoComplete="name" className="sm:col-span-2" />
      <Field {...bind("email")} label="Email" type="email" inputMode="email" autoComplete="email" className="sm:col-span-2" />
      <Field {...bind("phone", digits(10))} label="Phone number" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} />
      <Field {...bind("altPhone", digits(10))} label="Alternate phone" optional type="tel" inputMode="numeric" maxLength={10} />

      <div className="sm:col-span-2">
        <p className="mb-3 max-w-none font-display text-[15px] font-bold leading-[22px] text-ink">
          Address
        </p>
        <AddressFields
          idPrefix="bill"
          value={billing}
          onChange={setBilling}
          errors={submitted ? billingErrors : {}}
        />
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-center gap-3 font-display text-[14px] font-medium text-ink">
          <input
            type="checkbox"
            checked={values.sameShipping}
            onChange={(e) => setValues((p) => ({ ...p, sameShipping: e.target.checked }))}
            className={checkbox}
          />
          Ship to this address
        </label>
      </div>

      {!values.sameShipping && (
        <div className="sm:col-span-2">
          <p className="mb-3 max-w-none font-display text-[15px] font-bold leading-[22px] text-ink">
            Shipping address
          </p>
          <AddressFields
            idPrefix="ship"
            value={shipping}
            onChange={setShipping}
            errors={submitted ? shippingErrors : {}}
          />
        </div>
      )}

      <div className="grid gap-4 border-t border-border pt-5 sm:col-span-2">
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-5 text-ink">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              aria-invalid={consentError ? true : undefined}
              aria-describedby={consentError ? "consent-error" : undefined}
              onChange={(e) => {
                setValues((p) => ({ ...p, consent: e.target.checked }));
                setTouched((p) => ({ ...p, consent: true }));
              }}
              className={`${checkbox} mt-px`}
            />
            <span>
              I agree to the{" "}
              <Link href="/terms-of-service" target="_blank" className={legalLink}>
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy" target="_blank" className={legalLink}>
                Privacy Policy
              </Link>
              , and I consent to my DNA sample and genetic data being processed
              to deliver my report.
            </span>
          </label>
          {consentError && (
            <p
              id="consent-error"
              className="mt-1.5 max-w-none pl-8 font-display text-[12px] leading-4 text-error"
            >
              {consentError}
            </p>
          )}
        </div>

        <label className="flex cursor-pointer items-center gap-3 text-[13px] leading-5 text-ink/80">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className={checkbox}
          />
          Remember my details on this device for next time
        </label>
      </div>
    </form>
  );
}