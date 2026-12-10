
"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { getNewTabProps } from "@/lib/linkTarget";
import {
  getArticles,
  getCategoryName,
  strapiMedia,
  type BlogItem,
} from "@/lib/strapi";

const arrowBtn =
  "grid h-11 w-11 shrink-0 place-items-center rounded-full border-[1.5px] border-purple bg-white text-purple transition-colors hover:bg-purple hover:text-white";

type BlogCardProps = {
  blog: BlogItem;
  compact?: boolean;
};

export function BlogCard({ blog, compact = false }: BlogCardProps) {
  const cover = strapiMedia(blog.cover);

  return (
    <Link
      href={`/blogs/${blog.slug}`}
      {...getNewTabProps(`/blogs/${blog.slug}`)}
      className="blog-card group block h-full"
    >
      <article
        className={`h-full rounded-[10px] border border-transparent transition-shadow hover:shadow-md ${
          compact ? "p-4" : "p-5 md:p-7"
        }`}
        style={{
          background:
            "linear-gradient(#fff,#fff) padding-box, linear-gradient(180deg,#A641CF,#6083C0,#4AB3B1) border-box",
        }}
      >
        <div className="aspect-[331/227] w-full overflow-hidden rounded-lg bg-border">
          {cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cover}
              alt={blog.cover?.alternativeText || blog.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 font-display leading-4">
         <span className="font-plex text-[13px] uppercase text-black md:font-display md:text-[11px] md:text-ink">
  {getCategoryName(blog.category)}
</span>
         <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink transition-colors group-hover:text-purple md:text-[10px] md:tracking-wide md:group-hover:text-purple">
  Learn more ↗
</span>
        </div>

  <h3
  className={`mt-3 line-clamp-3 text-wrap font-display font-normal tracking-normal text-black transition-colors group-hover:text-purple md:mt-[7px] ${
    compact
      ? "text-[16px] leading-6"
      : "text-[20px] leading-[25px] md:text-[22px] md:leading-[28px]"
  }`}
>
  {blog.title}
</h3>

{blog.description && (
  <p
    className={`mt-3 font-plex text-black md:mt-[7px] ${
      compact
        ? "line-clamp-3 text-[12px] leading-[18px]"
        : "line-clamp-5 text-[14px] leading-[21px] md:max-w-[305px] md:text-[15px] md:leading-5"
    }`}
  >
    {blog.description}
  </p>
)}
      </article>
    </Link>
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="w-full animate-pulse" aria-hidden="true">
      <div className="aspect-[331/227] w-full rounded-lg bg-border" />
      <div className="mt-4 h-3 w-1/2 rounded bg-border" />
      <div className="mt-4 h-5 w-5/6 rounded bg-border" />
      <div className="mt-2 h-5 w-2/3 rounded bg-border" />
      <div className="mt-4 h-3 w-full rounded bg-border" />
      <div className="mt-2 h-3 w-4/5 rounded bg-border" />
    </div>
  );
}

type BlogCardsProps = {
  blogs?: BlogItem[];
  loading?: boolean;
};

export default function BlogCards({
  blogs: blogsProp,
  loading: loadingProp,
}: BlogCardsProps = {}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [fetched, setFetched] = useState<BlogItem[] | null>(null);

  useEffect(() => {
    if (blogsProp !== undefined) return;

    let active = true;

    getArticles({ limit: 9 })
      .then((articles) => {
        if (active) setFetched(articles);
      })
      .catch((error) => {
        console.error("Failed to load blogs from Strapi:", error);
        if (active) setFetched([]);
      });

    return () => {
      active = false;
    };
  }, [blogsProp]);

  const blogs = blogsProp ?? fetched ?? [];
  const loading =
    loadingProp ?? (blogsProp === undefined && fetched === null);
  const count = blogs.length;
  const showArrows = !loading && count > 1;

  /* Infinite loop: render the list several times and keep the scroll
     position inside the middle copy. Few blogs need more copies so the
     middle copy can always be reached. */
  const loops = showArrows;
  const copies = !loops ? 1 : count < 4 ? 5 : 3;
  const mid = Math.floor(copies / 2);
  const items = loops
    ? Array.from({ length: copies }, (_, copy) =>
        blogs.map((blog) => ({ blog, copy }))
      ).flat()
    : blogs.map((blog) => ({ blog, copy: 0 }));

  /* Width of one full copy of the list, measured from the DOM */
  const getSetWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track || count < 1) return 0;
    const first = track.children[0] as HTMLElement | undefined;
    const next = track.children[count] as HTMLElement | undefined;
    if (!first || !next) return 0;
    return next.offsetLeft - first.offsetLeft;
  }, [count]);

  /* Jump without animation (the track has scroll-smooth) */
  const jumpTo = useCallback((left: number) => {
    const track = trackRef.current;
    if (!track) return;
    const prev = track.style.scrollBehavior;
    track.style.scrollBehavior = "auto";
    track.scrollLeft = left;
    track.style.scrollBehavior = prev;
  }, []);

  /* Start in the middle copy */
  useLayoutEffect(() => {
    if (!loops) return;
    const setW = getSetWidth();
    if (setW) jumpTo(mid * setW);
  }, [loops, mid, count, getSetWidth, jumpTo]);

  /* When scrolling settles, wrap back into the middle copy */
  function handleScroll() {
    if (!loops) return;
    if (settleTimer.current) clearTimeout(settleTimer.current);

    settleTimer.current = setTimeout(() => {
      const track = trackRef.current;
      const setW = getSetWidth();
      if (!track || !setW) return;

      let left = track.scrollLeft;
      const min = mid * setW - 2;
      const max = (mid + 1) * setW - 2;

      if (left < min || left >= max) {
        while (left < min) left += setW;
        while (left >= max) left -= setW;
        jumpTo(left);
      }
    }, 120);
  }

  useEffect(() => {
    return () => {
      if (settleTimer.current) clearTimeout(settleTimer.current);
    };
  }, []);

  function scrollByCard(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const distance =
      (firstCard?.getBoundingClientRect().width ?? 338) + gap;

    track.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  }

  if (!loading && blogs.length === 0) {
    return (
      <p className="mx-auto py-10 text-center font-display text-base text-ink">
        New articles are on the way. Check back soon.
      </p>
    );
  }

  const arrowIcon = (d: string) => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-6 md:flex-nowrap">
        {showArrows && (
          <button
            type="button"
            aria-label="Previous blogs"
            onClick={() => scrollByCard(-1)}
            className={arrowBtn}
          >
            {arrowIcon("M19 12H5M12 19l-7-7 7-7")}
          </button>
        )}

        <ul
          ref={trackRef}
          onScroll={handleScroll}
          className="relative order-first -mx-2 -my-6 flex w-full min-w-0 list-none snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-2 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:order-none md:w-auto md:flex-1 md:gap-8"
        >
          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <li
                  key={index}
                  className="flex shrink-0 basis-[min(338px,86vw)] snap-start sm:basis-[calc((100%-2rem)/2)] lg:basis-[calc((100%-4rem)/3)]"
                >
                  <BlogCardSkeleton />
                </li>
              ))
            : items.map(({ blog, copy }, index) => (
                <li
                  key={`${copy}-${blog.documentId || blog.slug || index}`}
                  aria-hidden={copy !== mid || undefined}
                  className="flex shrink-0 basis-[min(338px,86vw)] snap-start sm:basis-[calc((100%-2rem)/2)] lg:basis-[calc((100%-4rem)/3)]"
                >
                  <BlogCard blog={blog} />
                </li>
              ))}
        </ul>

        {showArrows && (
          <button
            type="button"
            aria-label="Next blogs"
            onClick={() => scrollByCard(1)}
            className={arrowBtn}
          >
            {arrowIcon("M5 12h14M12 5l7 7-7 7")}
          </button>
        )}
      </div>

      {!loading && blogs.length > 0 && (
        <div className="mt-6 flex justify-center md:mt-10">
          <Link
            href="/blogs"
            className="inline-flex h-10 items-center rounded-full bg-purple px-6 font-display text-[14px] font-medium text-white transition-[filter] hover:brightness-110"
          >
            View More
          </Link>
        </div>
      )}
    </div>
  );
}