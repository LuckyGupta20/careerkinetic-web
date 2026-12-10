"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { getNewTabProps } from "@/lib/linkTarget";
import type { Blog } from "@/app/data/blogs";

const cardBorder = {
  background:
    "linear-gradient(#fff,#fff) padding-box, linear-gradient(180deg, #a641cf, #6083c0, #4ab3b1) border-box",
} as const;

const arrowBtn =
  "grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-purple bg-white text-purple transition-colors hover:bg-purple hover:text-white";

export default function RecommendedBlogs({ blogs }: { blogs: Blog[] }) {
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({
      left: dir * ((card?.offsetWidth ?? 330) + gap),
      behavior: "smooth",
    });
  };

  return (
    <>
      <ul
        ref={trackRef}
        className="-mx-5 mt-6 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto px-5 [scroll-padding-inline:20px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
      >
        {blogs.map((b) => (
          <li
  key={b.slug}
  className="w-[min(330px,calc(100vw-60px))] shrink-0 snap-start md:w-auto"
>
            <Link
              href={`/blogs/${b.slug}`}
              {...getNewTabProps(`/blogs/${b.slug}`)}
              className="flex h-full flex-col gap-[14px] rounded-[10px] border border-transparent px-5 py-6 transition-shadow hover:shadow-md md:gap-0 md:p-4"
              style={cardBorder}
            >
              <div className="relative h-[200px] w-full overflow-hidden rounded-[10px]">
                <Image
                  src={b.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 360px, calc(100vw - 100px)"
                  className="object-cover"
                />
              </div>

              <div className="flex items-center justify-between font-display text-[11px] leading-4 text-ink md:mt-3">
                <span className="uppercase">{b.category}</span>
                <span className="text-[10px] font-bold uppercase tracking-wide">
                  Learn more ↗
                </span>
              </div>

              <h3 className="font-display text-[18px] font-normal leading-6 text-ink md:mt-2">
                {b.title}
              </h3>

              <p className="max-w-none font-plex text-[12px] leading-[18px] text-ink md:mt-2">
                {b.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile arrows, left-aligned under the cards */}
      <div className="mt-6 flex gap-4 md:hidden">
        <button type="button" aria-label="Previous blogs" onClick={() => scrollByCard(-1)} className={arrowBtn}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <button type="button" aria-label="Next blogs" onClick={() => scrollByCard(1)} className={arrowBtn}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </>
  );
}