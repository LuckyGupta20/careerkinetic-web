import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | MyBodyQode",
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-5"
    >
      {/* Glow Purple: 460x460, #8F4FC8 @ 11%, blur 120 */}
      <div
  aria-hidden
  className="pointer-events-none absolute left-[58%] top-[2%] h-[320px] w-[320px] rounded-full md:h-[560px] md:w-[560px]"
  style={{
    background:
      "radial-gradient(circle, rgba(143,79,200,0.24) 0%, rgba(143,79,200,0.14) 45%, rgba(143,79,200,0) 70%)",
  }}
/>

      {/* Glow Teal: 420x420, #4AB3B1 @ 10%, blur 120 */}
      <div
  aria-hidden
  className="pointer-events-none absolute bottom-[8%] left-[6%] h-[300px] w-[300px] rounded-full md:bottom-auto md:left-[12%] md:top-[46%] md:h-[520px] md:w-[520px]"
  style={{
    background:
      "radial-gradient(circle, rgba(74,179,177,0.22) 0%, rgba(74,179,177,0.13) 45%, rgba(74,179,177,0) 70%)",
  }}
/>

      <div className="relative z-10 flex flex-col items-center text-center">
        <p
          aria-hidden
          className="max-w-none font-display text-[88px] font-bold leading-none tracking-[-0.06em] text-ink md:text-[128px]"
        >
          404
        </p>

        <h1 className="mt-4 font-display text-[28px] font-bold leading-none tracking-[-0.02em] text-ink md:text-[32px]">
          Page not found
        </h1>

        <p className="mt-4 max-w-[428px] font-display text-[16px] font-normal leading-[1.5] tracking-normal text-ink-soft">
          The page you’re looking for doesn’t exist or has moved.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-ink px-7 py-[14px] font-display text-[15px] font-medium leading-none text-white transition-[filter] hover:brightness-125"
        >
          Back to home
        </Link>
      </div>

      <p className="absolute bottom-10 max-w-none font-display text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted md:bottom-[110px]">
        Decode. Optimize. Evolve.
      </p>
    </main>
  );
}