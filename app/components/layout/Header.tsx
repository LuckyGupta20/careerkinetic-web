"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/components/cart/CartContext";
import BrandLogo from "@/app/components/layout/BrandLogo";
import { getNewTabProps } from "@/lib/linkTarget";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Test Kits", href: "/#test-kits" },
  { label: "QodAI", href: "/#qodai" },
  { label: "Resources", href: "/blogs" },
];

const ChevronRight = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="text-ink-muted"
  >
    <path d="m9 6 6 6-6 6" />
  </svg>
);

function CartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2.5 3.5h2.7l2.4 11.8a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8l1.7-7.3H6.3" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/about") return pathname === "/about";
    if (href === "/blogs") return pathname === "/blogs" || pathname.startsWith("/blogs/");
    return false;
  };

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open
          ? "border-border bg-white/95 backdrop-blur-md"
          : "border-border/60 bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-5 md:px-8 lg:h-[76px]">
        {/* Brand */}
        <Link
          href="/"
          aria-label="MyBodyQode Home"
          onClick={close}
          className="flex shrink-0 items-center"
        >
          <BrandLogo size="md" priority />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:flex lg:items-center lg:gap-9">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                {...getNewTabProps(item.href)}
                aria-current={active ? "page" : undefined}
                className={`font-sans text-[14px] font-medium tracking-[-0.01em] transition-colors ${
                  active
                    ? "text-ink-strong underline decoration-ink-strong/40 decoration-[1.5px] underline-offset-[6px]"
                    : "text-ink-body hover:text-ink-strong"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right utilities: Cart + CTA (desktop) / Cart + Menu toggle (mobile) */}
        <div className="flex items-center gap-2.5 lg:gap-3">
          <Link
            href="/cart"
            onClick={close}
            aria-label={`Cart${count > 0 ? `, ${count} items` : ""}`}
            className={`relative grid h-10 w-10 place-items-center rounded-full border transition-colors ${
              pathname === "/cart"
                ? "border-ink-strong bg-mist text-ink-strong"
                : "border-border bg-white text-ink-strong hover:border-ink/30 hover:bg-mist"
            }`}
          >
            <CartIcon />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ink-strong px-1 font-sans text-[10px] font-semibold leading-none text-white">
                {count}
              </span>
            )}
          </Link>

          <Link
            href="/#quiz"
            className="hidden h-10 items-center justify-center rounded-full bg-ink-strong px-5 font-sans text-[13px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-ink lg:inline-flex"
          >
            Take the Quiz
          </Link>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-ink-strong transition-colors hover:bg-mist lg:hidden"
          >
            {open ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t border-border bg-white lg:hidden"
        >
          <div className="mx-auto flex min-h-full w-full max-w-[1280px] flex-col px-5 pb-10 pt-2">
            <ul className="flex list-none flex-col divide-y divide-border">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    {...getNewTabProps(item.href)}
                    onClick={close}
                    className="flex h-14 items-center justify-between font-sans text-[16px] font-medium text-ink-strong"
                  >
                    {item.label}
                    {ChevronRight}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/#quiz"
                onClick={close}
                className="flex h-12 items-center justify-center rounded-full bg-ink-strong font-sans text-[15px] font-medium text-white transition-colors hover:bg-ink"
              >
                Take the DNA Quiz
              </Link>
              <Link
                href="/#test-kits"
                onClick={close}
                className="flex h-12 items-center justify-center rounded-full border border-border bg-white font-sans text-[15px] font-medium text-ink-strong transition-colors hover:bg-mist"
              >
                Explore Test Kits
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}