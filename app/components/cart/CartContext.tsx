"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CATALOG } from "@/app/data/products";

export type CartLine = {
  id: string; // kit id: "muscle" | "caffeine" | "hair"
  plan: string; // "lite" | "pro"
  qty: number;
};

export const MAX_QTY = 10;

type CartContextValue = {
  count: number; // total quantity, 0 when empty
  items: CartLine[];
  hydrated: boolean; // false until the saved cart has been read from storage
  addItem: (id: string, plan: string) => void;
  removeItem: (id: string, plan: string) => void;
  setQty: (id: string, plan: string, qty: number) => void; // qty < 1 removes the line
  clear: () => void;
  // Moves a line to another plan. Merges into the target line if it already exists.
  changePlan: (id: string, from: string, to: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "mbq-cart";

function sanitize(data: unknown): CartLine[] | null {
  if (!Array.isArray(data)) return null;
  const out: CartLine[] = [];
  for (const l of data) {
    if (!l || typeof l.id !== "string" || typeof l.plan !== "string") continue;
    if (!CATALOG[l.id]?.plans[l.plan as "lite" | "pro"]) continue; // unknown kit or plan
    const qty = Math.min(MAX_QTY, Math.max(1, Math.floor(Number(l.qty)) || 1));
    const same = out.find((o) => o.id === l.id && o.plan === l.plan);
    if (same) same.qty = Math.min(MAX_QTY, same.qty + qty);
    else out.push({ id: l.id, plan: l.plan, qty });
  }
  return out;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]); // always starts empty
  const [hydrated, setHydrated] = useState(false);

  // Load saved cart once after mount (avoids SSR hydration mismatch)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
        const parsed = sanitize(JSON.parse(raw));
        if (parsed) setItems(parsed);
      }
    } catch {}
    setHydrated(true);
  }, []);

  // Save on every change, but only after the initial load
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, hydrated]);

  // Keep other browser tabs in sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      try {
                const parsed = sanitize(e.newValue ? JSON.parse(e.newValue) : []);
        if (parsed) setItems(parsed);
      } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const count = useMemo(
    () => items.reduce((sum, line) => sum + line.qty, 0),
    [items],
  );

  const addItem = useCallback((id: string, plan: string) => {
    setItems((prev) => {
      const existing = prev.find((l) => l.id === id && l.plan === plan);
      if (existing) {
        return prev.map((l) =>
          l === existing ? { ...l, qty: Math.min(l.qty + 1, MAX_QTY) } : l,
        );
      }
      return [...prev, { id, plan, qty: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: string, plan: string) => {
    setItems((prev) => prev.filter((l) => !(l.id === id && l.plan === plan)));
  }, []);

  const setQty = useCallback((id: string, plan: string, qty: number) => {
    setItems((prev) =>
      qty < 1
        ? prev.filter((l) => !(l.id === id && l.plan === plan))
        : prev.map((l) =>
            l.id === id && l.plan === plan
              ? { ...l, qty: Math.min(qty, MAX_QTY) }
              : l,
          ),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const changePlan = useCallback((id: string, from: string, to: string) => {
    setItems((prev) => {
      const line = prev.find((l) => l.id === id && l.plan === from);
      if (!line || from === to) return prev;
      const target = prev.find((l) => l.id === id && l.plan === to);
      if (target) {
        return prev
          .filter((l) => l !== line)
          .map((l) =>
            l === target ? { ...l, qty: Math.min(l.qty + line.qty, MAX_QTY) } : l,
          );
      }
      return prev.map((l) => (l === line ? { ...l, plan: to } : l));
    });
  }, []);

  const value = useMemo(
    () => ({ count, items, hydrated, addItem, removeItem, setQty, clear, changePlan }),
    [count, items, hydrated, addItem, removeItem, setQty, clear, changePlan],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      {/* Announces the new total to screen readers whenever it changes */}
      <p className="sr-only" role="status">
        {`${count} items in cart`}
      </p>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return ctx;
}