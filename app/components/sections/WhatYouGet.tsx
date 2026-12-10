"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

/* =========================================================
   BEYOND THE TEST — carousel (brief sections 2 + 3)
   Replaces the old "What will matter" ring carousel.
   ========================================================= */

const AUTOPLAY_MS = 4500; // slow, pauseable (brief section 3)

// TODO: confirm destinations with the content owners before launch.
// Brief rule: no dead links. If the QodAI page or roadmap page isn't live,
// point these to the on-page sections instead.
const CTA_LINKS = {
  understand: "#test-kits", // available Qodes / test-kit section
  personalise: "/qodai", // QodAI page (or "#mbq-vision" until it's ready)
  next: "#mbq-vision", // MBQ vision section (roadmap page only when ready)
};

type Slide = {
  id: "understand" | "personalise" | "next";
  title: string;
  body: string;
  cta: string;
  href: string;
  alt: string;
};

// Approved copy: use as written unless content owners approve changes.
const slides: Slide[] = [
  {
    id: "understand",
    title: "Understand your Qode",
    body: "Explore selected genetic insights related to muscle, caffeine and hair. Discover what they may mean for your lifestyle, without reducing your individuality to a single result.",
    cta: "Explore Our Qodes",
    href: CTA_LINKS.understand,
    alt: "Illustration of a DNA double helix in teal and purple, representing selected genetic insights.",
  },
  {
    id: "personalise",
    title: "Meet QodAI",
    body: "Your biology is personal. Your guidance should be, too. QodAI is being developed to help connect your biological insights, lifestyle and goals with practical next steps.",
    cta: "Discover QodAI",
    href: CTA_LINKS.personalise,
    alt: "Illustration of connected nodes around a central circle, representing biology, lifestyle and goals coming together.",
  },
  {
    id: "next",
    title: "The next chapter of your Qode",
    body: "We’re working towards a more connected way to explore your biology and everyday wellness, with new areas of personalisation and lifestyle intelligence over time.",
    cta: "Explore What’s Next",
    href: CTA_LINKS.next,
    alt: "Illustration of a person at the start of a winding path with milestones leading towards a rising sun.",
  },
];

const N = slides.length;
const mod = (n: number) => ((n % N) + N) % N;

/* ---------------------------------------------------------
   Illustrations — one visual language: soft mist ground,
   brand gradient strokes, round caps, no text, no UI chrome.
   --------------------------------------------------------- */

const helixPath = (phase: number) => {
  const pts: string[] = [];
  for (let x = 30; x <= 450; x += 10) {
    const y = 180 + 64 * Math.sin((x / 480) * Math.PI * 3 + phase);
    pts.push(`${x === 30 ? "M" : "L"}${x} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
};

function HelixArt() {
  const rungs = [];
  for (let x = 54; x <= 438; x += 24) {
    const a = 180 + 64 * Math.sin((x / 480) * Math.PI * 3);
    const b = 180 + 64 * Math.sin((x / 480) * Math.PI * 3 + Math.PI);
    rungs.push({ x, a: +a.toFixed(1), b: +b.toFixed(1) });
  }
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="mbq-helix-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--mbq-teal)" />
          <stop offset="45%" stopColor="var(--mbq-periwinkle)" />
          <stop offset="100%" stopColor="var(--mbq-purple)" />
        </linearGradient>
      </defs>
      <circle cx="240" cy="180" r="132" fill="var(--mbq-white)" opacity="0.7" />
      {rungs.map((r) => (
        <line
          key={r.x}
          x1={r.x}
          y1={r.a}
          x2={r.x}
          y2={r.b}
          stroke="var(--mbq-lavender)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
      <path
        d={helixPath(0)}
        fill="none"
        stroke="url(#mbq-helix-g)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={helixPath(Math.PI)}
        fill="none"
        stroke="var(--mbq-magenta)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
      <circle cx="240" cy="180" r="9" fill="var(--mbq-teal)" />
    </svg>
  );
}

function NetworkArt() {
  const nodes = [
    { x: 118, y: 96, r: 12, c: "var(--mbq-teal)" },
    { x: 372, y: 84, r: 10, c: "var(--mbq-periwinkle)" },
    { x: 400, y: 214, r: 14, c: "var(--mbq-magenta)" },
    { x: 292, y: 304, r: 10, c: "var(--mbq-teal)" },
    { x: 104, y: 252, r: 13, c: "var(--mbq-purple)" },
  ];
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="mbq-net-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--mbq-teal)" />
          <stop offset="40%" stopColor="var(--mbq-periwinkle)" />
          <stop offset="100%" stopColor="var(--mbq-magenta)" />
        </linearGradient>
      </defs>
      <circle
        cx="240"
        cy="180"
        r="124"
        fill="none"
        stroke="var(--mbq-lavender)"
        strokeWidth="1.5"
        strokeDasharray="3 8"
        strokeLinecap="round"
      />
      <circle cx="240" cy="180" r="84" fill="var(--mbq-white)" opacity="0.7" />
      {nodes.map((n) => (
        <line
          key={`${n.x}-${n.y}`}
          x1="240"
          y1="180"
          x2={n.x}
          y2={n.y}
          stroke="var(--mbq-lavender)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
      {nodes.map((n) => (
        <circle key={`c-${n.x}-${n.y}`} cx={n.x} cy={n.y} r={n.r} fill={n.c} />
      ))}
      <circle cx="240" cy="180" r="44" fill="url(#mbq-net-g)" />
      <circle cx="240" cy="180" r="16" fill="var(--mbq-white)" opacity="0.9" />
    </svg>
  );
}

function JourneyArt() {
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="mbq-path-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--mbq-teal)" />
          <stop offset="50%" stopColor="var(--mbq-periwinkle)" />
          <stop offset="100%" stopColor="var(--mbq-purple)" />
        </linearGradient>
        <linearGradient id="mbq-sun-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--mbq-purple)" />
          <stop offset="100%" stopColor="var(--mbq-magenta)" />
        </linearGradient>
      </defs>
      <circle cx="378" cy="108" r="60" fill="url(#mbq-sun-g)" opacity="0.9" />
      <circle cx="378" cy="108" r="84" fill="none" stroke="var(--mbq-lavender)" strokeWidth="1.5" />
      <path
        d="M60 312 C 150 312, 150 236, 232 236 S 320 168, 378 168"
        fill="none"
        stroke="url(#mbq-path-g)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* milestones */}
      <circle cx="150" cy="290" r="8" fill="var(--mbq-white)" stroke="var(--mbq-periwinkle)" strokeWidth="3" />
      <circle cx="262" cy="226" r="8" fill="var(--mbq-white)" stroke="var(--mbq-purple)" strokeWidth="3" />
      <circle cx="338" cy="176" r="8" fill="var(--mbq-white)" stroke="var(--mbq-magenta)" strokeWidth="3" />
      {/* simple person at the start of the path */}
      <circle cx="82" cy="252" r="13" fill="var(--mbq-teal)" />
      <path
        d="M62 306 C 62 278, 70 270, 82 270 S 102 278, 102 306 Z"
        fill="var(--mbq-teal)"
      />
    </svg>
  );
}

const ART: Record<Slide["id"], () => React.ReactElement> = {
  understand: HelixArt,
  personalise: NetworkArt,
  next: JourneyArt,
};

/* ---------------------------------------------------------
   Component
   --------------------------------------------------------- */

export default function WhatYouGet() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);

  const next = () => setIndex((i) => mod(i + 1));
  const prev = () => setIndex((i) => mod(i - 1));

  // Respect reduced motion: never autoplay for those users.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      setReduced(true);
    }
  }, []);

  // Story-style autoplay: the active bar fills over AUTOPLAY_MS and, when it
  // finishes, we move to the next slide. Pause freezes the bar itself
  // (animation-play-state), so resuming continues from where it stopped.
  const onFillEnd = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    next();
  };

  const slide = slides[index];
  const Art = ART[slide.id];

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const ctrl =
    "grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-muted transition-colors hover:text-purple";

  return (
    <section
      id="qodai"
      className="section scroll-mt-[145px] bg-mist pb-28 md:bg-white md:pb-[120px]"
      aria-labelledby="beyond-test-heading"
      aria-roledescription="carousel"
    >
      <style>{`@keyframes mbq-story-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
      <div className="container flex flex-col items-center">
        {/* Section headline + intro */}
        <h2
          id="beyond-test-heading"
          className="text-center font-display text-[30px] font-bold leading-[38px] text-ink md:text-[36px] md:leading-[44px]"
        >
          Beyond the test.
        </h2>
        <p className="mt-4 text-center font-plex text-[16px] leading-6 text-ink/85 md:text-[18px] md:leading-7">
          Your biology is one part of your story. Your everyday life is another.
          <br className="hidden md:block" />{" "}
          Explore selected genetic insights, understand your lifestyle and
          discover a more personal approach to everyday wellness.
        </p>

        {/* Carousel */}
        <div
          className="mt-10 w-full max-w-[1000px] md:mt-16"
          onKeyDown={onKeyDown}
        >
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${N}`}
            aria-live={playing ? "off" : "polite"}
            className="wyg-fade grid items-center gap-8 md:grid-cols-2 md:gap-16"
          >
            {/* Visual: top on mobile, left on desktop */}
            <div
              role="img"
              aria-label={slide.alt}
              className="mx-auto aspect-[4/3] w-full max-w-[480px]"
            >
              <Art />
            </div>

            {/* Copy */}
            <div className="text-center md:text-left">
              <h3 className="font-display text-[26px] font-bold leading-8 text-ink md:text-[32px] md:leading-10">
                {slide.title}
              </h3>
              <p className="mt-3 font-plex text-[16px] leading-6 text-ink/85 md:text-[18px] md:leading-7">
                {slide.body}
              </p>
              <Link href={slide.href} className="btn btn-primary mt-6">
                {slide.cta} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Controls: previous, pause/play, next */}
          <div className="mt-10 flex flex-col items-center gap-4 md:mt-12">
            <div className="flex items-center gap-2">
              <button type="button" onClick={prev} aria-label="Previous slide" className={ctrl}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17 4v16L4 12z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause autoplay" : "Play autoplay"}
                className={ctrl}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {playing ? (
                    <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
                  ) : (
                    <path d="M7 4l13 8-13 8z" />
                  )}
                </svg>
              </button>

              <button type="button" onClick={next} aria-label="Next slide" className={ctrl}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 4v16l13-8z" />
                </svg>
              </button>
            </div>

            {/* Same dots as before, but the active one is a bar that fills over
                the autoplay time (one bar at a time). Pause freezes it. */}
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}: ${s.title}`}
                  aria-current={i === index ? "true" : undefined}
                  className="grid h-6 place-items-center"
                >
                  <span
                    className={`block h-2 overflow-hidden rounded-full bg-lavender transition-all duration-300 ${
                      i === index ? "w-24 md:w-32" : "w-2"
                    }`}
                  >
                    {i === index && (
                      <span
                        key={index}
                        className="block h-full w-full origin-left rounded-full bg-purple"
                        style={
                          reduced
                            ? undefined
                            : {
                                animation: `mbq-story-fill ${AUTOPLAY_MS}ms linear forwards`,
                                animationPlayState: playing ? "running" : "paused",
                              }
                        }
                        onAnimationEnd={onFillEnd}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}