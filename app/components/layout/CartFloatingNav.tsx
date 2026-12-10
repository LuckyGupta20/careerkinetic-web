"use client";

import type { ComponentProps } from "react";
import FloatingNav from "@/app/components/layout/FloatingNav";
import { useCart } from "@/app/components/cart/CartContext";

// Same as <FloatingNav />, but cartCount always comes from the cart.
export default function CartFloatingNav(
  props: Omit<ComponentProps<typeof FloatingNav>, "cartCount">
) {
  const { count } = useCart();
  return <FloatingNav {...props} cartCount={count} />;
}