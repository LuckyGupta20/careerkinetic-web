"use client";

import { useEffect, useRef, useState } from "react";

export default function DecorReveal({
  side,
  children,
}: {
  side: "left" | "right";
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const from = side === "left" ? "-140px" : "140px";

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-0 z-10 h-full w-screen -translate-x-1/2"
    >
      <div
        className="h-full w-full transition-[translate,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          translate: visible ? "0 0" : `${from} 0`,
          opacity: visible ? 1 : 0,
        }}
      >
        {children}
      </div>
    </div>
  );
}