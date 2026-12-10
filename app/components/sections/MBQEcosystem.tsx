import Link from "next/link";

/* =========================================================
   THE MBQ ECOSYSTEM — "More than a result." (brief section 5)
   Sits directly after Simple Test Kits, so visitors first see
   what they can buy today, then the broader direction.

   Guardrails from the brief: do not imply wearable, CGM or app
   integrations are live, do not promise medical outcomes, and
   describe roadmap items as vision / planned, never as current
   features. The copy below is exactly as written in the brief.
   ========================================================= */

// TODO: the brief gives no destination for this CTA. Confirm with the
// content owners (an MBQ vision / about page is the likely target).
// Per the brief, do not ship a dead link.
const VISION_HREF = "/about";

const PILLARS = [
  {
    title: "Your biology",
    text: "Explore selected genetic insights through MBQ’s available Qodes.",
  },
  {
    title: "Your lifestyle",
    text: "Bring your routines, preferences and goals into the picture.",
  },
  {
    title: "Your personalisation",
    text: "Our vision for QodAI is to help translate biological and lifestyle information into understandable, practical guidance.",
  },
  {
    title: "Your evolving journey",
    text: "Over time, MBQ aims to connect more aspects of everyday wellness, with future integrations clearly identified as they become available.",
  },
];

export default function MBQEcosystem() {
  return (
    <section
      id="mbq-vision"
      className="section scroll-mt-[100px] bg-mist"
      aria-labelledby="mbq-vision-heading"
    >
      <div className="container flex flex-col items-center">
        <h2
          id="mbq-vision-heading"
          className="text-center font-display text-[30px] font-bold leading-[38px] text-ink md:text-[36px] md:leading-[44px]"
        >
          More than a result.
        </h2>
        <p className="mt-4 max-w-[560px] text-center font-plex text-[16px] leading-6 text-ink/85 md:text-[18px] md:leading-7">
          Understanding is the beginning. The bigger vision is to make
          biological insights more meaningful in everyday life.
        </p>

        <ul className="mt-10 grid w-full list-none grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <li
              key={pillar.title}
              className="rounded-[8px] border-2 border-lavender bg-white p-6"
            >
              <h3 className="font-display text-[18px] font-bold leading-6 text-ink">
                {pillar.title}
              </h3>
              <p className="mt-3 max-w-none font-plex text-[15px] leading-[22px] text-ink/85">
                {pillar.text}
              </p>
            </li>
          ))}
        </ul>

        <Link href={VISION_HREF} className="btn btn-primary mt-10 md:mt-12">
          Discover the MBQ Vision <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}