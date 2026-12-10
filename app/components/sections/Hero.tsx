import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="border-b border-border bg-white pt-16 lg:pt-[76px]"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-8 px-5 py-8 md:px-8 lg:grid-cols-12 lg:gap-14 lg:py-14">
        {/* Left: Minimal clinical copy */}
        <div className="lg:col-span-6">
          <h1
            id="hero-heading"
            className="font-heading text-[38px] font-bold leading-[1.06] tracking-[-0.03em] text-ink-strong sm:text-[46px] lg:text-[54px]"
          >
            A more personal <br />
            way to <span className="text-[#2E9690]">health.</span>
          </h1>

          <p className="mt-5 max-w-[440px] font-sans text-[16px] leading-[1.6] text-ink-body lg:text-[18px]">
            At-home DNA test kits for muscle, caffeine, and hair — paired with
            QodAI guidance.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#test-kits"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink-strong px-7 font-sans text-[14px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-ink"
            >
              Explore Test Kits
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>

            <a
              href="#quiz"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-white px-7 font-sans text-[14px] font-medium tracking-[-0.01em] text-ink-strong transition-colors hover:border-ink/30 hover:bg-mist"
            >
              Take the DNA Quiz
            </a>
          </div>
        </div>

        {/* Right: Clean studio kit & saliva tube stage */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/80 bg-[#ECECE9]">
            <Image
              src="/images/hero/kit-studio-branded.jpg"
              alt="MyBodyQode at-home DNA test kit and saliva collection tube"
              fill
              priority
              sizes="(min-width: 1024px) 580px, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
