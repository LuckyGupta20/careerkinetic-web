"use client";

import { useState } from "react";
import Image from "next/image";
import { MAX_QTY } from "@/app/components/cart/CartContext";
import { card } from "@/app/components/cart/shared";
import type { Line } from "@/app/components/cart/useCartLines";
import { extraGenes, formatINR } from "@/app/data/products";

function QtyButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid h-9 w-9 place-items-center rounded-full border-[1.5px] border-border font-display text-[18px] leading-none text-ink transition-colors hover:border-purple hover:text-purple disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

export default function LineItem({
  line,
  onQty,
  onRemove,
  onUpgrade,
}: {
  line: Line;
  onQty: (qty: number) => void;
  onRemove: () => void;
  onUpgrade: () => void;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `details-${line.id}-${line.planKey}`;
  const name = `${line.product.title} ${line.planKey === "pro" ? "Pro" : "Lite"}`;

  const pro = line.product.plans.pro;
  const canUpgrade = line.planKey === "lite";
  const diff = pro.price - line.plan.price;
  const extra = extraGenes(line.plan.genes, pro.genes);

  return (
    <li className={card}>
      <div className="flex gap-4 md:gap-5">
        <Image
          src={line.product.image}
          alt=""
          width={96}
          height={96}
          className="h-20 w-20 shrink-0 rounded-[12px] object-cover md:h-24 md:w-24"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
            <div className="min-w-0">
              <h2 className="font-display text-[17px] font-bold leading-6 text-ink md:text-[18px]">
                {name}
              </h2>
              <p className="mt-0.5 max-w-none text-[13px] leading-[18px] font-medium text-purple">
                {line.plan.genes}
              </p>
            </div>
            <p className="shrink-0 font-display text-[17px] font-bold leading-6 text-ink md:text-[18px]">
              {formatINR(line.plan.price * line.qty)}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <div className="flex items-center gap-3" role="group" aria-label={`Quantity for ${name}`}>
              <QtyButton label={`Decrease quantity of ${name}`} onClick={() => onQty(line.qty - 1)} disabled={line.qty <= 1}>
                −
              </QtyButton>
              <span className="min-w-6 text-center font-display text-[16px] font-medium text-ink" aria-live="polite">
                {line.qty}
              </span>
              <QtyButton label={`Increase quantity of ${name}`} onClick={() => onQty(line.qty + 1)} disabled={line.qty >= MAX_QTY}>
                +
              </QtyButton>
            </div>
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${name}`}
              className="font-display text-[14px] font-medium text-ink/70 underline underline-offset-4 transition-colors hover:text-error"
            >
              Remove
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 border-t border-border pt-4">
        <p className="line-clamp-2 max-w-none font-plex text-[13px] leading-5 text-ink/75">
          {line.product.blurb}
        </p>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-2 inline-flex items-center gap-1.5 font-display text-[14px] font-medium text-purple transition-opacity hover:opacity-75"
        >
          {open ? "Hide details" : "See details"}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {open && (
          <div id={panelId} className="mt-3 rounded-[12px] bg-mist p-4">
            <p className="max-w-none font-display text-[14px] font-bold leading-5 text-ink">
              {name}
            </p>
            <p className="mt-1 max-w-none font-plex text-[13px] leading-5 text-ink/80">
              {line.plan.desc}
            </p>
            <p className="mt-4 max-w-none font-display text-[13px] font-bold leading-[18px] text-ink">
              What it reveals
            </p>
            <ul className="mt-2 grid list-none gap-2">
              {line.product.reveal.map((r) => (
                <li key={r.title} className="font-plex text-[13px] leading-5 text-ink/80">
                  <span className="font-medium text-ink">{r.title}.</span> {r.text}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {canUpgrade && (
        <div className="mt-4 flex flex-col gap-3 rounded-[12px] border-[1.5px] border-lavender-light bg-lavender-tint p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-none font-display text-[13px] leading-5 text-ink">
            Upgrade to Pro for {formatINR(diff)} more per kit and add {extra}.
          </p>
          <button
            type="button"
            onClick={onUpgrade}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-purple bg-white px-5 font-display text-[14px] font-medium text-purple transition-colors hover:bg-purple hover:text-white"
          >
            Switch to Pro
          </button>
        </div>
      )}
    </li>
  );
}