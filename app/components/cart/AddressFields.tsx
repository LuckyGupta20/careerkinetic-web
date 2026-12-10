"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { type AddressErrors, type AddressParts } from "./address";
import { usePincodeLookup } from "./usePincodeLookup";

/* =========================================================
   Address block with pincode lookup.
   1. Customer types a 6-digit pincode.
   2. We fetch the areas for it and show them in a dropdown.
   3. Picking an area fills City and State.
   4. Customer adds flat/house no., building, street and landmark.
   If the lookup fails or the pincode isn't found, area, city and state
   become normal text fields so nobody is blocked from ordering.

   Field ids are `${idPrefix}-pincode`, `${idPrefix}-area`, ... so the form
   can focus the first invalid one.
   ========================================================= */

function Field({
  id,
  label,
  optional,
  error,
  hint,
  className = "",
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block">
        {label}
        {optional && <span className="font-normal text-ink-muted"> (optional)</span>}
      </label>
      {children}
      {hint && <p className="mt-1 max-w-none text-[12px] leading-4 text-ink-muted">{hint}</p>}
      {error && (
        <p id={`${id}-err`} className="mt-1 max-w-none text-[13px] leading-[18px] text-error">
          {error}
        </p>
      )}
    </div>
  );
}

export default function AddressFields({
  idPrefix,
  value,
  onChange,
  errors = {},
}: {
  idPrefix: string;
  value: AddressParts;
  onChange: (next: AddressParts) => void;
  errors?: AddressErrors;
}) {
  const { status, areas } = usePincodeLookup(value.pincode);
  const manual = status === "notfound" || status === "error";
  const locked = status === "success"; // city/state come from the chosen area

  // Always call the latest onChange / value from the effect below
  const latest = useRef({ value, onChange });
  useEffect(() => {
    latest.current = { value, onChange };
  });

  // Only one area for this pincode: select it for the customer
  useEffect(() => {
    if (status !== "success" || areas.length !== 1) return;
    const { value: v, onChange: change } = latest.current;
    const only = areas[0];
    if (v.area === only.name) return;
    change({ ...v, area: only.name, city: only.district, state: only.state });
  }, [status, areas]);

  const set = (patch: Partial<AddressParts>) => onChange({ ...value, ...patch });

  const onPincode = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 6);
    if (digits === value.pincode) return;
    // A new pincode means the old area, city and state no longer apply
    onChange({ ...value, pincode: digits, area: "", city: "", state: "" });
  };

  const onArea = (name: string) => {
    const picked = areas.find((a) => a.name === name);
    set({ area: name, city: picked?.district ?? "", state: picked?.state ?? "" });
  };

  const err = (k: keyof AddressParts) => errors[k];
  const aria = (k: keyof AddressParts) => ({
    "aria-invalid": err(k) ? (true as const) : undefined,
    "aria-describedby": err(k) ? `${idPrefix}-${k}-err` : undefined,
  });
  const id = (k: keyof AddressParts) => `${idPrefix}-${k}`;
  const readonlyCls = "bg-mist text-ink";

  const statusText =
    status === "loading"
      ? "Looking up your area…"
      : status === "success"
        ? areas.length === 1
          ? "Area found."
          : `${areas.length} areas found. Select yours.`
        : status === "notfound"
          ? "We couldn’t find this pincode. Check it, or enter your area, city and state below."
          : status === "error"
            ? "We couldn’t look this up right now. Please enter your area, city and state below."
            : "";

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id={id("pincode")} label="Pincode" error={err("pincode")} className="sm:col-span-2">
        <input
          id={id("pincode")}
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          placeholder="6-digit pincode"
          value={value.pincode}
          onChange={(e) => onPincode(e.target.value)}
          {...aria("pincode")}
        />
        <p className="mt-1 max-w-none text-[12px] leading-4 text-ink-muted" aria-live="polite">
          {statusText}
        </p>
      </Field>

      <Field id={id("area")} label="Area / locality" error={err("area")} className="sm:col-span-2">
        {manual ? (
          <input
            id={id("area")}
            type="text"
            placeholder="Your area or locality"
            value={value.area}
            onChange={(e) => set({ area: e.target.value })}
            {...aria("area")}
          />
        ) : (
          <select
            id={id("area")}
            value={value.area}
            disabled={!locked}
            onChange={(e) => onArea(e.target.value)}
            {...aria("area")}
          >
            <option value="">
              {status === "loading"
                ? "Looking up…"
                : locked
                  ? "Select your area"
                  : "Enter your pincode first"}
            </option>
            {areas.map((a) => (
              <option key={a.name} value={a.name}>
                {a.name}
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field id={id("city")} label="City / district" error={err("city")}>
        <input
          id={id("city")}
          type="text"
          placeholder="Auto-filled"
          value={value.city}
          readOnly={!manual}
          aria-readonly={!manual || undefined}
          onChange={(e) => set({ city: e.target.value })}
          className={manual ? "" : readonlyCls}
          {...aria("city")}
        />
      </Field>

      <Field id={id("state")} label="State" error={err("state")}>
        <input
          id={id("state")}
          type="text"
          placeholder="Auto-filled"
          value={value.state}
          readOnly={!manual}
          aria-readonly={!manual || undefined}
          onChange={(e) => set({ state: e.target.value })}
          className={manual ? "" : readonlyCls}
          {...aria("state")}
        />
      </Field>

      <Field id={id("house")} label="Flat / house no." error={err("house")}>
        <input
          id={id("house")}
          type="text"
          autoComplete="address-line1"
          placeholder="e.g. Flat 302"
          value={value.house}
          onChange={(e) => set({ house: e.target.value })}
          {...aria("house")}
        />
      </Field>

      <Field id={id("building")} label="Building / society" optional error={err("building")}>
        <input
          id={id("building")}
          type="text"
          placeholder="e.g. Sunrise Apartments"
          value={value.building}
          onChange={(e) => set({ building: e.target.value })}
          {...aria("building")}
        />
      </Field>

      <Field id={id("street")} label="Street / road" error={err("street")} className="sm:col-span-2">
        <input
          id={id("street")}
          type="text"
          autoComplete="address-line2"
          placeholder="e.g. MG Road"
          value={value.street}
          onChange={(e) => set({ street: e.target.value })}
          {...aria("street")}
        />
      </Field>

      <Field id={id("landmark")} label="Landmark" optional error={err("landmark")} className="sm:col-span-2">
        <input
          id={id("landmark")}
          type="text"
          placeholder="e.g. Near City Mall"
          value={value.landmark}
          onChange={(e) => set({ landmark: e.target.value })}
          {...aria("landmark")}
        />
      </Field>
    </div>
  );
}