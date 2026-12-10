"use client";

import { useEffect, useState } from "react";
import { PIN_RE } from "./address";

export type PincodeArea = {
  name: string;
  district: string;
  state: string;
  delivery: boolean;
};

export type LookupStatus = "idle" | "loading" | "success" | "notfound" | "error";

type Result = {
  pin: string;
  status: "success" | "notfound" | "error";
  areas: PincodeArea[];
};

// Remembers answers for this visit so re-typing a pincode is instant.
const cache = new Map<string, PincodeArea[]>();

export function usePincodeLookup(pincode: string): {
  status: LookupStatus;
  areas: PincodeArea[];
} {
  const [result, setResult] = useState<Result | null>(null);
  const valid = PIN_RE.test(pincode);

  useEffect(() => {
    if (!valid || cache.has(pincode)) return;
    const controller = new AbortController();

    fetch(`/api/pincode/${pincode}`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error("lookup failed");
        const data: { areas?: PincodeArea[] } = await res.json();
        const areas = data.areas ?? [];
        cache.set(pincode, areas);
        setResult({
          pin: pincode,
          status: areas.length ? "success" : "notfound",
          areas,
        });
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === "AbortError") return;
        setResult({ pin: pincode, status: "error", areas: [] });
      });

    return () => controller.abort();
  }, [pincode, valid]);

  if (!valid) return { status: "idle", areas: [] };
  const cached = cache.get(pincode);
  if (cached) return { status: cached.length ? "success" : "notfound", areas: cached };
  if (result && result.pin === pincode) return { status: result.status, areas: result.areas };
  return { status: "loading", areas: [] };
}