"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { useReveal } from "@/app/components/hooks/useReveal";

export type PlanKey = "lite" | "pro";

// Brief section 4: show Lite and Pro with marker names and prices clearly
// visible. Anything else (kit contents, QodAI Early Access, badges) is left
// out until it is confirmed.
type PlanInfo = {
  genes: string;
  price: string;
};

type KitCardData = {
  id: string; // matches the ids in KITS (hair / muscle / caffeine) so "Explore" opens the right popup
  title: string;
  image: string;
  imageAlt: string;
  desc: string;
  lite: PlanInfo;
  pro: PlanInfo;
};

// Copy, markers and prices from the brief (section 4). Order: Muscle, Caffeine, Hair.
// Images: export each kit photo from Figma into public/test-kits/
const CARDS: KitCardData[] = [
  {
    id: "muscle",
    title: "Muscle Qode",
    image: "/test-kits/muscle-qode.png",
    imageAlt: "Muscle Qode DNA test kit",
    desc: "Explore selected genetic information associated with muscle-related traits and understand the role genetics may play alongside training and lifestyle.",
    lite: { genes: "ACTN3", price: "₹3,499" },
    pro: { genes: "ACTN3 + ACE", price: "₹4,999" },
  },
  {
    id: "caffeine",
    title: "Caffeine Qode",
    image: "/test-kits/caffeine-qode.png",
    imageAlt: "Caffeine Qode DNA test kit",
    desc: "Explore selected genetic information related to caffeine processing and response, alongside your everyday caffeine habits.",
    lite: { genes: "CYP1A2", price: "₹3,499" },
    pro: { genes: "CYP1A2 + ADORA2A", price: "₹4,999" },
  },
  {
    id: "hair",
    title: "Hair Qode",
    image: "/test-kits/hair-qode.png",
    imageAlt: "Hair Qode DNA test kit",
    desc: "Explore selected genetic information associated with hair-related traits and put it into context with your hair-care routine.",
    lite: { genes: "FGFR2", price: "₹3,499" },
    pro: { genes: "FGFR2 + EDAR", price: "₹4,999" },
  },
];

function PlanOption({
  label,
  plan,
  selected,
  onSelect,
  className = "",
}: {
  label: string;
  plan: PlanInfo;
  selected: boolean;
  onSelect: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`relative w-full rounded-[12px] border-[1.5px] px-3.5 py-2.5 text-left transition-colors ${
        selected
          ? "border-purple bg-lavender-tint"
          : "border-border bg-mist hover:border-lavender-light"
      } ${className}`}
    >
      <span className="flex items-center justify-between gap-2.5">
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors ${
              selected
                ? "border-purple bg-purple"
                : "border-ink-muted/45 bg-white"
            }`}
          >
            {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          </span>
          <span className="font-display text-[12px] font-semibold uppercase leading-4 tracking-[0.08em] text-ink-strong">
            {label} · {plan.genes}
          </span>
        </span>
        <span className="font-display text-[17px] font-bold leading-6 text-ink-strong tabular-nums">
          {plan.price}
        </span>
      </span>
    </button>
  );
}

function KitCard({
  card,
  index,
  onLearnMore,
  onAddToCart,
}: {
  card: KitCardData;
  index: number;
  onLearnMore: (id: string) => void;
  onAddToCart?: (id: string, plan: PlanKey) => void;
}) {
  const [plan, setPlan] = useState<PlanKey>("pro");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1400);
    return () => window.clearTimeout(timer);
  }, [added]);

  const handleAdd = () => {
    onAddToCart?.(card.id, plan);
    setAdded(true);
  };

  return (
    <li
      className="reveal-item relative row-span-6 grid grid-rows-subgrid gap-y-0 rounded-[16px] border border-border bg-white p-5 transition-all duration-200 hover:border-purple hover:shadow-md"
      style={{ "--i": index } as CSSProperties}
    >
      {/* Mouse-only: makes the whole card open the popup. Keyboard and screen
          reader users use the "Explore details" button below. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => onLearnMore(card.id)}
        className="absolute inset-0 rounded-[16px]"
      />

      <div className="relative h-[220px] w-full overflow-hidden rounded-[12px] bg-white sm:h-[236px]">
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 100vw"
          className="object-contain object-center"
        />
      </div>

      <h3 className="mt-3.5 font-display text-[21px] font-bold leading-7 tracking-[-0.015em] text-ink-strong">
        {card.title}
      </h3>

      <p className="mt-1.5 max-w-none font-plex text-[14px] leading-[21px] text-ink-body">
        {card.desc}
      </p>

      <div
        role="radiogroup"
        aria-label={`${card.title} plans`}
        className="relative z-10 row-span-2 mt-4 grid grid-rows-subgrid gap-y-0"
      >
        <PlanOption
          label="Lite"
          plan={card.lite}
          selected={plan === "lite"}
          onSelect={() => setPlan("lite")}
        />
        <PlanOption
          label="Pro"
          plan={card.pro}
          selected={plan === "pro"}
          onSelect={() => setPlan("pro")}
          className="mt-2"
        />
      </div>

      <div className="relative z-10 mt-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onLearnMore(card.id)}
          aria-haspopup="dialog"
          className="flex h-11 w-full items-center justify-center rounded-full border-[1.5px] border-border bg-white px-4 font-display text-[14px] font-medium text-ink-strong transition-colors hover:border-purple hover:text-purple"
        >
          Explore details
        </button>

        <button
          type="button"
          onClick={handleAdd}
          className={`flex h-11 w-full items-center justify-center rounded-full px-4 font-display text-[14px] font-medium text-white transition-colors ${
            added ? "bg-teal-deep" : "bg-ink-strong hover:bg-purple"
          }`}
        >
          {added ? "Added ✓" : "Add to cart →"}
        </button>
      </div>
    </li>
  );
}

export default function TestKitCards({
  onLearnMore,
  onAddToCart,
}: {
  onLearnMore: (id: string) => void;
  onAddToCart?: (id: string, plan: PlanKey) => void;
}) {
  const { ref, visible } = useReveal<HTMLUListElement>(0.08);

  return (
    <ul
      ref={ref}
      className={`reveal-list ${visible ? "is-visible" : ""} grid list-none grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}
    >
      {CARDS.map((card, i) => (
        <KitCard
          key={card.id}
          card={card}
          index={i}
          onLearnMore={onLearnMore}
          onAddToCart={onAddToCart}
        />
      ))}
    </ul>
  );
}
