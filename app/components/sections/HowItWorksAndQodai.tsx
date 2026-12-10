
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
const steps = [
  {
    title: "Discover Your Qode",
    subtitle: "Understand what makes you, you.",
    description:
      "We decode insights from your genetics and lifestyle to reveal how your body naturally responds.",
    icon: "/images/how-it-works/quiz.png",
  },
  {
    title: "Explore Your DNA",
    subtitle: "Turn insights into action.",
    description:
      "We combine your biology, lifestyle and AI-powered guidance to create simple, personalized plans you can follow.",
    icon: "/images/how-it-works/kit.png",
  },
  {
    title: "Understand Your Insights",
    subtitle: "Build a healthier, brighter tomorrow.",
    description:
      "As you take action, you continue to evolve — building better habits, improved well-being and a more fulfilling life.",
    icon: "/images/how-it-works/report.png",
  },
];

function ArrowRight() {
  return (
    <svg
      width="14"
      height="26"
      viewBox="0 0 14 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 1l12 12L1 25" />
    </svg>
  );
}

function CurvedArrow() {
  return (
    <svg
      width="46"
      height="33"
      viewBox="0 0 46 33"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="quiz-arrow-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#000000" />
          <stop offset="1" stopColor="#666666" />
        </linearGradient>
      </defs>
      {/* curve */}
      <path
        d="M1 3C20 0 38 8 42 29"
        stroke="url(#quiz-arrow-gradient)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* arrowhead */}
      <path
        d="M34 23L42 30L45 18"
        stroke="url(#quiz-arrow-gradient)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}



export default function HowItWorksAndQodai() {
  const listRef = useRef<HTMLOListElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // play once
        }
      },
      { threshold: 0.35 }, // starts when ~35% of the steps are on screen
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      {/* How MBQ Works */}
      <section
        id="how-it-works"
        className="section"
        aria-labelledby="how-it-works-heading"
      >
        <div className="container flex flex-col items-center">
          <div className="flex w-full flex-col items-center text-center">
  {/* Eyebrow */}
  <p className="font-display text-[12px] font-medium uppercase tracking-[0.25em] text-ink">
    Our Philosophy
  </p>

  {/* Heading with side rules */}
  <div className="mt-3 flex w-full items-center justify-center gap-6">
    <span aria-hidden="true" className="hidden h-px flex-1 bg-lavender-line md:block" />
    <h2
      id="how-it-works-heading"
      className="bg-[linear-gradient(90deg,#4ab3b1_0%,#667bc3_38%,#8f4fc8_70%,#a641cf_100%)] bg-clip-text font-display text-[34px] font-bold leading-[1.1] tracking-[-0.01em] text-transparent md:text-[48px]"
    >
      Decode. Optimize. Evolve.
    </h2>
    <span aria-hidden="true" className="hidden h-px flex-1 bg-lavender-line md:block" />
  </div>

  {/* Subline */}
  <p className="mt-4 max-w-[720px] font-sans text-[15px] leading-6 text-ink-body md:text-[17px]">
    From your unique biology to everyday choices — a natural, intelligent
    path to a healthier you.
  </p>
</div>

          {/* Steps */}
          <ol
  ref={listRef}
  className={`reveal-list ${visible ? "is-visible" : ""} mt-16 flex w-full max-w-[1000px] list-none flex-col items-center gap-8 md:mt-24 md:flex-row md:items-start md:justify-between md:gap-0`}
>
  {steps.map((step, i) => (
    <React.Fragment key={step.title}>
      <li
  className="reveal-item flex w-full max-w-[280px] flex-col items-center text-center md:max-w-[240px] md:items-start md:text-left"
  style={{ "--i": i * 2 } as React.CSSProperties}
>
<Image
  src={step.icon}
  alt=""
  width={160}
  height={160}
  className="h-[120px] w-[120px] md:h-[160px] md:w-[160px]"
/>
  <h3 className="mt-6 font-display text-[22px] font-bold leading-7 text-ink md:mt-10 md:text-[20px] md:font-semibold">
  {step.title}
</h3>
<p className="mt-3 font-display text-[17px] font-semibold leading-6 text-ink">
  {step.subtitle}
</p>
<p className="mt-3 font-plex text-[16px] leading-6 text-ink/80 md:leading-7">
  {step.description}
</p>
</li>

{i < steps.length - 1 && (
  <>
    {/* Mobile: chevron pointing down, like Figma */}
    <span
      className="reveal-item text-ink/70 md:hidden"
      style={{ "--i": i * 2 + 1 } as React.CSSProperties}
      aria-hidden="true"
    >
      <svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 2l8 8 8-8" />
      </svg>
    </span>

    {/* Desktop: arrow pointing right (unchanged) */}
    <span
      className="reveal-item hidden shrink-0 self-center text-ink/70 md:block"
      style={{ "--i": i * 2 + 1 } as React.CSSProperties}
      aria-hidden="true"
    >
      <ArrowRight />
    </span>
  </>
)}
    </React.Fragment>
  ))}
</ol>

{/* Clarification note */}
<div className="mt-16 flex w-fit max-w-full items-center gap-3 rounded-[16px] bg-teal/15 px-5 py-3 md:mt-20">
  <span className="font-serif text-[18px] font-bold italic leading-none text-ink">
    !
  </span>
  <p className="max-w-none font-plex text-[14px] leading-[21px] text-ink/90 md:text-[15px] md:leading-[22px] md:text-ink/80 lg:whitespace-nowrap">
    <strong className="mr-1 font-display text-[15px] leading-[21px] font-bold text-ink md:text-[18px] md:leading-normal">
      Clarification:
    </strong>
    Qode card Preview is based on your answers, not DNA. Genetic insights
    require lab testing. Explore Today.
  </p>
</div>

{/* Take your quiz anytime */}
<a
  href="#about"
  className="mt-16 flex items-start gap-3 font-plex text-[15px] text-ink hover:text-purple"
>
  <span className="pt-1">Take your QUIZ anytime!</span>
</a>
        </div>
      </section>

    </>
  );
}

