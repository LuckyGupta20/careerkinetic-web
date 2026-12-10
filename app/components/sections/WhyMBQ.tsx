"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { useReveal } from "@/app/components/hooks/useReveal";

const reasons = [
  {
    title: "Backed from local",
    description:
      "Genetic insights grounded on Indian scientific research and reliable testing.",
    icon: "/icons/why-dna copy.png", // DNA helix (Figma row 1)
  },
  {
    title: "Built on your DNA",
    description: "Personalized insights based on your unique genetic profile.",
    icon: "/icons/why-science copy.png", // microscope (Figma row 2)
  },
  {
    title: "Insights you can act on",
    description:
      "Clear, practical information to help you make more informed daily choices.",
    icon: "/icons/why-insights.png", // clipboard (Figma row 3)
  },
];

export default function WhyMBQ() {
  const { ref, visible } = useReveal<HTMLUListElement>(0.3);
  const sectionRef = useRef<HTMLElement>(null);

  // Writes scroll progress (--p, -1 → 1) onto the section; only the background uses it.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
      el.style.setProperty("--p", Math.max(-1, Math.min(1, p)).toFixed(3));
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-mbq"
      className="section relative flex items-center overflow-hidden bg-navy md:min-h-[780px]"
      style={{ "--p": 0 } as CSSProperties}
      aria-labelledby="why-mbq-heading"
    >
      {/* Layer 1: lab photo, the only parallax layer (±200px) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -inset-y-56"
        style={{
          transform: "translate3d(0, calc(var(--p) * -200px), 0)",
          willChange: "transform",
        }}
      >
        <Image
  src="/images/beyond-lifestyle/bg-image.png"
  alt=""
  fill
  sizes="100vw"
  className="object-cover brightness-[0.60] saturate-[0.9]"
  priority={false}
/>
      </div>

      {/* Layer 2: dark base tint */}
<div aria-hidden className="pointer-events-none absolute inset-0 bg-navy/60" />

{/* Layer 3: gradient, same stops as Figma */}
<div
  aria-hidden
  className="pointer-events-none absolute inset-0"
  style={{
    background:
      "linear-gradient(45deg, rgba(0,125,125,0.55) 0%, rgba(0,64,159,0.45) 50%, rgba(87,0,122,0.65) 100%)",
  }}
/>

      <div className="container relative flex flex-col items-center py-16 md:py-24">
        <h2
  id="why-mbq-heading"
  className="text-center font-display text-[32px] font-bold leading-[38px] tracking-normal text-white md:text-[36px] md:leading-[44px] md:tracking-[-0.02em]"
>
          Why do <span className="text-purple">Today?</span>
        </h2>

        <ul
          ref={ref}
          className={`reveal-list ${visible ? "is-visible" : ""} mx-auto mt-14 flex w-fit list-none flex-col gap-10`}
        >
          {reasons.map((reason, i) => (
            <li
              key={reason.title}
              className="reveal-item grid min-h-[120px] grid-cols-[96px_auto] gap-x-6 md:gap-x-20"
              style={{ "--i": i } as CSSProperties}
            >
              <div className="self-center">
                <Image
                  src={reason.icon}
                  alt=""
                  width={96}
                  height={96}
                  className="h-[96px] w-[96px] object-contain"
                />
              </div>

              <div>
                <h3 className="font-display text-[20px] font-bold leading-[26px] tracking-normal text-white md:text-[18px] md:leading-7">
  {reason.title}
</h3>
                <p className="mt-1 max-w-[238px] font-plex text-[16px] leading-[23px] text-mist/90 md:max-w-[200px] md:leading-[22px] md:text-white/80">
  {reason.description}
</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}