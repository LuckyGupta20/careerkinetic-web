import Image from "next/image";
import Link from "next/link";

export default function FounderStory() {
  return (
    <section
      id="founder-story"
      className="bg-white py-16 md:py-24"
      aria-labelledby="founder-heading"
    >
      <div className="grid w-full items-center gap-6 px-5 md:grid-cols-2 md:gap-16 md:px-10 lg:px-16 xl:px-60">
        {/* Left: about copy */}
        <div>
          <p className="font-plex text-[11px] font-normal uppercase leading-none tracking-[2px] text-ink-muted md:font-sans md:font-medium md:leading-[1.625] md:tracking-[0.2em]">
            About MyBodyQode
          </p>

          <h2
            id="founder-heading"
            className="mt-4 text-[26px] font-bold leading-[32px] tracking-normal text-ink-strong md:text-[32px] md:font-medium md:leading-tight md:tracking-[-0.02em]"
          >
            Making biological lifestyle insights more understandable and
            accessible.
          </h2>

          <p className="mt-5 font-plex text-[14px] leading-[22px] text-ink-body md:font-sans md:leading-[24px]">
            MyBodyQode was founded to close the gap between complex genetic
            information and everyday self-understanding. We start with lived
            experience — your training, your caffeine story, your hair history —
            and layer in targeted genetic insights where they can add context,
            not certainty.
          </p>

          <p className="mt-4 font-plex text-[14px] leading-[22px] text-ink-body md:font-sans md:leading-[24px]">
            Our India-first approach means we prioritize relevance and clarity
            for Indian contexts where supported by evidence, and we are
            transparent about where evidence is still emerging. Long-term, QodAI
            aims to connect phenotype, genotype, lifestyle, and wearables you
            choose to share, turning them into understandable, everyday
            guidance.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/about"
              className="rounded-full bg-ink-strong px-5 py-2.5 text-[13px] font-medium text-white transition hover:bg-ink-deep"
            >
              Full About Page →
            </Link>
            <span className="rounded-full border border-black/10 border-lavender-line px-4 py-2.5 text-[13px] text-ink-muted md:text-[12px]">
              Founder letter inside
            </span>
          </div>
        </div>

        {/* Right: founder note card */}
        <div className="rounded-2xl border border-black/10 bg-surface p-5 md:rounded-3xl md:p-8">
          <div className="flex items-center gap-4">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
              <Image
                src="/founder.png"
                alt="Naveen Sai Chowdary, founder of MyBodyQode"
                fill
                sizes="48px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <p className="text-[14px] font-medium text-ink-strong md:font-semibold">
                Founder Note
              </p>
              <p className="text-[12px] text-ink-muted">Why MBQ exists</p>
            </div>
          </div>

          <p className="mt-4 text-[14px] leading-[24px] text-ink-deep md:mt-6">
            “We built MBQ because biological data often feels either overly
            clinical or overly hyped. We wanted a middle path — premium,
            precise, but human. Start with curiosity, add layers only when they
            genuinely help you understand yourself.”
          </p>

          <div className="mt-4 border-t border-black/10 pt-4 md:mt-6">
            <p className="text-[11px] text-ink-faint">
              No diagnosis. No medical advice. Information for exploration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}