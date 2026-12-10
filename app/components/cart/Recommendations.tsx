
"use client";

import Image from "next/image";
import { useCart } from "@/app/components/cart/CartContext";
import { card } from "@/app/components/cart/shared";
import { CATALOG, formatINR, type PlanKey } from "@/app/data/products";

// Kits that are not in the cart yet
export default function Recommendations() {
  const { items, addItem } = useCart();
  const inCart = new Set(items.map((l) => l.id));
  const picks = Object.entries(CATALOG).filter(([id]) => !inCart.has(id));

  if (picks.length === 0) return null;

  return (
    <section aria-labelledby="recs-heading">
      <h2 id="recs-heading" className="font-display text-[22px] font-bold leading-7 text-ink">
        Complete your Qode
      </h2>
      <ul className="mt-4 grid list-none gap-4 sm:grid-cols-2">
        {picks.map(([id, product]) => (
          <li key={id} className={`${card} flex flex-col gap-4`}>
            <div className="flex gap-4">
              <Image
                src={product.image}
                alt=""
                width={72}
                height={72}
                className="h-[72px] w-[72px] shrink-0 rounded-[12px] object-cover"
              />
              <div className="min-w-0">
                <h3 className="font-display text-[16px] font-bold leading-6 text-ink">
                  {product.title}
                </h3>
                <p className="mt-1 line-clamp-2 max-w-none font-plex text-[13px] leading-5 text-ink/75">
                  {product.blurb}
                </p>
              </div>
            </div>
            <div className="mt-auto grid grid-cols-2 gap-3">
              {(["lite", "pro"] as PlanKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => addItem(id, key)}
                  aria-label={`Add ${product.title} ${key === "pro" ? "Pro" : "Lite"} to cart`}
                  className="flex min-h-[44px] flex-col items-center justify-center rounded-full border-[1.5px] border-ink px-3 py-1.5 font-display leading-4 text-ink transition-colors hover:border-purple hover:text-purple"
                >
                  <span className="text-[13px] font-medium">
                    Add {key === "pro" ? "Pro" : "Lite"}
                  </span>
                  <span className="text-[12px] text-ink/70">
                    {formatINR(product.plans[key].price)}
                  </span>
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}