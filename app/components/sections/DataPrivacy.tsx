import Image from "next/image";

export default function DataPrivacy() {
  return (
    <section
      id="privacy"
      className="relative overflow-hidden bg-white py-28 md:py-44"
      aria-labelledby="privacy-heading"
    >
      {/* Desktop glows: upper half (Figma), fading out toward the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            "radial-gradient(ellipse 24% 38% at 0% 42%, color-mix(in srgb, var(--mbq-teal) 42%, transparent), transparent), radial-gradient(ellipse 26% 42% at 100% 40%, color-mix(in srgb, var(--mbq-purple) 60%, transparent), transparent)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
        }}
      />

      {/* Mobile glows (Figma): two blurred ellipses */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[130px] top-[150px] h-[260px] w-[200px] rounded-full bg-teal/50 blur-[35px] md:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[140px] top-[415px] h-[300px] w-[200px] rounded-full bg-purple/50 blur-[40px] md:hidden"
      />

      <div className="container relative flex flex-col items-center text-center">
        {/* ISO card: 210 x 125, radius 8 */}
        <div className="relative mt-14 h-[125px] w-[210px] rounded-[8px] bg-white shadow-iso-card">
          <Image
            src="/icons/iso-badge.png"
            alt=""
            width={80}
            height={120}
            className="absolute -top-[50px] left-1/2 h-[120px] w-[80px] -translate-x-1/2 object-contain"
          />
          <p className="absolute inset-x-0 top-[80px] max-w-none font-plex text-[18px] leading-[18px] text-black md:font-sans md:text-[20px] md:leading-[25px]">
            ISO 15189:2022
          </p>
        </div>

        {/* Caption: Space Grotesk 13px, one line on desktop */}
        <p className="mt-[64px] max-w-none font-display text-[14px] font-medium leading-[20px] text-teal-deep md:whitespace-nowrap md:text-[13px] md:leading-[18px]">
          Encrypted, never sold, delete anytime. Built on Indian data privacy
          principles.
        </p>

        <h2
          id="privacy-heading"
          className="mt-5 font-display text-[30px] font-bold leading-[36px] tracking-normal text-ink md:mt-10 md:text-[36px] md:leading-[44px] md:tracking-[-0.02em]"
        >
          Your data is <span className="text-purple">yours.</span>
        </h2>

        {/* Paragraph: IBM Plex 16/26, 6 fixed lines on desktop like Figma */}
        <p className="mt-5 max-w-[560px] font-plex text-[16px] leading-[24px] text-ink md:mt-3 md:font-sans md:leading-[26px]">
          Your DNA data stays under your control. We use encryption
          <br className="hidden md:block" /> and privacy-first practices to
          protect your information, never
          <br className="hidden md:block" /> sell your personal or genetic
          data, and give you the option to
          <br className="hidden md:block" /> delete your data whenever you
          choose.
          <span className="block">
            Built with Indian data privacy principles in mind, MBQ puts
            <br className="hidden md:block" /> transparency, security, and your
            consent first.
          </span>
        </p>
      </div>
    </section>
  );
}