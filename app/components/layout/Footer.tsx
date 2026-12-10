


import Link from "next/link";
import BrandLogo from "@/app/components/layout/BrandLogo";
import { getNewTabProps } from "@/lib/linkTarget";

// Replace the href values with the real routes when the pages exist.
const columns = [
  {
    heading: "Platform",
    links: [
      { label: "DNA Testing", href: "/#test-kits" },
      { label: "Qodai AI", href: "/#qodai" },
      { label: "HIQ Score", href: "#" },
      { label: "DNA Quiz", href: "/#quiz" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Join Waitlist", href: "#" },
      { label: "Investors", href: "#" },
      { label: "Support", href: "#" },
      { label: "Blog", href: "/blogs" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-border bg-mist"
      role="contentinfo"
    >
      <div className="container pb-10 pt-10 md:pb-8 md:pt-16">
        <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-x-3 gap-y-8 min-[380px]:gap-x-5 md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-x-6 md:gap-y-10">
          {/* Brand */}
          <div className="col-span-full md:col-span-1">
            <Link href="/" aria-label="MyBodyQode Home" className="inline-flex items-center">
              <BrandLogo size="lg" />
            </Link>
            <p className="mt-2 text-[16px] leading-6 text-ink-soft md:mt-3 md:font-sans md:text-[14px] md:leading-none md:text-ink">
  Decode. Optimize. Evolve.
</p>
          </div>

          {/* Link columns */}
          {columns.map((column) => (
            <nav key={column.heading} aria-label={column.heading} className="min-w-0">
              <h2 className="font-display text-[12px] font-bold uppercase leading-4 tracking-[0.04em] text-teal-deep md:text-[11px] md:leading-none md:tracking-normal">
  {column.heading}
</h2>
              <ul className="mt-2 flex list-none flex-col gap-[6px] md:mt-[22px] md:gap-0">
  {column.links.map((link) => (
    <li key={link.label}>
      <Link
        href={link.href}
        {...getNewTabProps(link.href)}
        className="font-display text-[12px] leading-5 text-ink transition-colors hover:text-purple min-[380px]:whitespace-nowrap min-[380px]:text-[14px] md:text-[12px] md:leading-[18px]"
      >
        {link.label}
      </Link>
    </li>
  ))}
</ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-9 border-t border-border pt-8 md:mt-16 md:border-t-0 md:pt-0">
          <p className="mx-auto max-w-none text-center text-[14px] leading-5 text-ink-soft md:font-sans md:leading-[17px] md:text-ink">
            © {new Date().getFullYear()} MyBodyQode. All rights reserved. | Built
            with precision for your bio-individuality. | Web crafted by{" "}
            <a
  href="https://redfibre.co/"
  className="text-error hover:underline"
  target="_blank"
  rel="noopener noreferrer"
>
  Red Fibre
</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

