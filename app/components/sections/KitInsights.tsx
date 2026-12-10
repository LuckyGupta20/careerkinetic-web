"use client";

import { useId, useState, type ReactNode } from "react";

/* =========================================================
   KitInsights — the "What does X Qode reveal? / Why choose X Qode?"
   block inside the kit popup. Copy is passed in unchanged from the
   KITS data; this component only changes how it looks and behaves.
   Icons are inline SVG, so no new package is needed.
   ========================================================= */

type Tab = "reveal" | "why";

const ic = (children: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="h-6 w-6"
  >
    {children}
  </svg>
);

const ICONS: Record<string, ReactNode> = {
  // Muscle
  dumbbell: ic(<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />),
  trend: ic(
    <>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </>
  ),
  target: ic(
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </>
  ),
  // Caffeine
  pulse: ic(<path d="M3 12h4l3-8 4 16 3-8h4" />),
  zap: ic(<path d="M13 2 4 14h7l-1 8 9-12h-7z" />),
  coffee: ic(
    <>
      <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" />
      <path d="M8 3c0 1.2 1 1.2 1 2.4M12 3c0 1.2 1 1.2 1 2.4" />
    </>
  ),
  // Hair
  strands: ic(
    <>
      <path d="M6 3c2.5 6-2.5 12 0 18" strokeWidth="1.2" />
      <path d="M12 3c2.5 6-2.5 12 0 18" strokeWidth="2" />
      <path d="M18 3c2.5 6-2.5 12 0 18" strokeWidth="2.8" />
    </>
  ),
  waves: ic(
    <>
      <path d="M3 8c3-3 6 3 9 0s6 3 9 0" />
      <path d="M3 13c3-3 6 3 9 0s6 3 9 0" />
      <path d="M3 18c3-3 6 3 9 0s6 3 9 0" />
    </>
  ),
  sparkles: ic(
    <>
      <path d="M11 3l1.8 4.7L17.5 9.5l-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </>
  ),
  // Tabs + list
  eye: ic(
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  shield: ic(
    <>
      <path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  check: ic(<path d="M5 12.5l4.5 4.5L19 7.5" />),
};

// One icon per card, in the same order as the kit's "reveal" items.
const CARD_ICONS: Record<string, string[]> = {
  muscle: ["dumbbell", "trend", "target"],
  caffeine: ["pulse", "zap", "coffee"],
  hair: ["strands", "waves", "sparkles"],
};

export default function KitInsights({
  kitId,
  name,
  reveal,
  why,
}: {
  kitId: string;
  name: string; // "Muscle" -> "Muscle Qode"
  reveal: { title: string; text: string }[];
  why: string[];
}) {
  const uid = useId();
  const [tab, setTab] = useState<Tab>("reveal");

  const tabs = [
    { key: "reveal", icon: "eye", short: "What it reveals", long: `What does ${name} Qode reveal?` },
    { key: "why", icon: "shield", short: "Why choose it", long: `Why choose ${name} Qode?` },
  ] as const;
  const activeIndex = tab === "reveal" ? 0 : 1;
  const cardIcons = CARD_ICONS[kitId] ?? [];

  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const nextTab: Tab = tab === "reveal" ? "why" : "reveal";
    setTab(nextTab);
    document.getElementById(`${uid}-tab-${nextTab}`)?.focus();
  };

  return (
    <div className="mt-4 md:mt-6">
      {/* Entrance animation for cards and list items (replays on every tab change) */}
      <style>{`@keyframes kit-rise{from{opacity:0;transform:translateY(14px)}}.kit-rise{animation:kit-rise 450ms cubic-bezier(.22,1,.36,1) backwards}`}</style>

      {/* Segmented tabs with a sliding highlight */}
      <div
        role="tablist"
        aria-label={`${name} Qode details`}
        onKeyDown={onTabKey}
        className="relative grid grid-cols-2 rounded-full bg-lavender-tint p-1 md:max-w-[720px]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              id={`${uid}-tab-${t.key}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${uid}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => setTab(t.key)}
              className={`relative z-10 flex items-center justify-center gap-2 rounded-full px-2 py-2.5 font-display text-[13px] font-bold leading-5 transition-colors max-md:whitespace-nowrap md:px-3 md:text-[15px] ${
                active ? "text-ink" : "text-ink/60 hover:text-ink"
              }`}
            >
              <span
                className={`shrink-0 transition-colors max-[380px]:hidden [&>svg]:h-[18px] [&>svg]:w-[18px] ${
                  active ? "text-purple" : "text-ink/50"
                }`}
              >
                {ICONS[t.icon]}
              </span>
              <span className="md:hidden">{t.short}</span>
              <span className="hidden md:inline">{t.long}</span>
            </button>
          );
        })}
      </div>

      {/* key={tab} remounts the panel so the entrance animation plays again */}
      <div
        key={tab}
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${tab}`}
        className="mt-4 md:mt-6"
      >
        {tab === "reveal" ? (
          <div className="grid gap-3 md:grid-cols-3 md:gap-5">
            {reveal.map((item, i) => (
              <div
                key={item.title}
                style={{ animationDelay: `${i * 90}ms` }}
                className="kit-rise group flex gap-4 rounded-[14px] border-[1.5px] border-lavender bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-purple hover:shadow-md active:scale-[0.99] md:min-h-[156px] md:flex-col md:gap-3 md:p-6"
              >
                {/* Icon tile: soft tint, turns into the brand gradient on hover */}
                <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-teal-mist to-lavender-tint text-purple transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 md:h-12 md:w-12">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-brand-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="relative transition-colors duration-300 group-hover:text-white">
                    {ICONS[cardIcons[i] ?? "sparkles"]}
                  </span>
                </span>

                <div>
                  <h4 className="text-[15px] font-bold leading-[22px] text-ink md:text-[16px]">
                    {item.title}
                  </h4>
                  <p className="kit-body mt-1 max-w-none text-[14px] leading-[22px] md:mt-2">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <ul className="grid list-none gap-2 md:grid-cols-2 md:gap-x-5 md:gap-y-3">
            {why.map((point, i) => (
              <li
                key={point}
                style={{ animationDelay: `${i * 70}ms` }}
                className="kit-rise group flex items-center gap-3 rounded-[12px] border border-transparent bg-lavender-tint px-3.5 py-3 font-plex text-[14px] leading-[22px] text-ink transition-all duration-300 hover:translate-x-1 hover:border-lavender hover:bg-white hover:shadow-md md:border-lavender-line md:bg-white md:text-[16px] md:leading-6"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-mist text-teal-deep transition-transform duration-300 group-hover:scale-110 [&>svg]:h-4 [&>svg]:w-4">
                  {ICONS.check}
                </span>
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}