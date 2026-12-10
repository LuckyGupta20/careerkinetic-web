"use client";

import React, { useRef, useState } from "react";

/* ---------------------------------------------------------------
   Fill these in when you have the real info.
   - logos:  add `src` to show an image instead of the grey "logo" box
   - people: add `quote` and/or `avatar` (image path) and edit name/place
---------------------------------------------------------------- */
type Logo = { id: number; src?: string; alt?: string };
type Person = {
  id: number;
  name: string;
  place: string;
  quote?: string;
  avatar?: string;
};

const LOGOS: Logo[] = [{ id: 1 }, { id: 2 }, { id: 3 }];

const PEOPLE: Person[] = [
  { id: 1, name: "Name", place: "Place, Organisation" },
  { id: 2, name: "Name", place: "Place, Organisation" },
  { id: 3, name: "Name", place: "Place, Organisation" },
  { id: 4, name: "Name", place: "Place, Organisation" },
  { id: 5, name: "Name", place: "Place, Organisation" },
];

export default function BBPWKHAS() {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, scrollLeft: 0, moved: false });
  const [selected, setSelected] = useState<number | null>(null);

  /* ---- drag to slide with the mouse (touch uses native scrolling) ---- */
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    drag.current = {
      down: true,
      startX: e.clientX,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!drag.current.down || !el) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 5) {
      drag.current.moved = true;
      el.classList.add("is-dragging");
    }
    if (drag.current.moved) el.scrollLeft = drag.current.scrollLeft - dx;
  };

  const endDrag = () => {
    drag.current.down = false;
    trackRef.current?.classList.remove("is-dragging");
  };

  /* ---- click a card: toggle its purple border (ignored after a drag) ---- */
  const toggle = (id: number) => {
    if (drag.current.moved) {
      drag.current.moved = false;
      return;
    }
    setSelected((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="trusted-by-leaders"
      className="overflow-hidden bg-white py-16"
      aria-labelledby="bbp-heading"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5">
        {/* Heading */}
        <div className="text-center">
          <p className="bbp-eyebrow max-w-none">Trusted by leaders</p>
          <h2
            id="bbp-heading"
            className="mx-auto mt-3 max-w-[800px] text-[32px] leading-[40px] font-bold text-ink text-wrap md:text-[40px] md:leading-[48px]"
          >
            Backed by people who know health and{" "}
            <span className="text-purple">science</span>
          </h2>
        </div>

        {/* Logos */}
        <div className="mt-9 flex flex-wrap justify-center gap-6">
          {LOGOS.map((logo) => (
            <div key={logo.id} className="bbp-logo">
              {logo.src ? <img src={logo.src} alt={logo.alt ?? ""} /> : "logo"}
            </div>
          ))}
        </div>

        {/* Slider */}
        <div
          ref={trackRef}
          className="bbp-track mt-[60px]"
          role="region"
          aria-label="Testimonials"
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
        >
          {PEOPLE.map((p) => (
            <div
              key={p.id}
              role="button"
              tabIndex={0}
              aria-pressed={selected === p.id}
              onClick={() => toggle(p.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggle(p.id);
                }
              }}
              className="bbp-card"
            >
              {p.quote && <p className="bbp-quote max-w-none">{p.quote}</p>}

              <div className="bbp-person">
                <div className="bbp-avatar">
                  {p.avatar && <img src={p.avatar} alt="" draggable={false} />}
                </div>
                <div>
                  <p className="bbp-name max-w-none">{p.name}</p>
                  <p className="bbp-place max-w-none">{p.place}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}