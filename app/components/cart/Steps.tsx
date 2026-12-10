import Link from "next/link";

const STEPS = ["Cart", "Details", "Confirmation"];

// current: 0 = cart, 1 = details, 3 = everything done
export default function Steps({
  current,
  cartHref,
}: {
  current: number;
  cartHref?: string; // makes the "Cart" step a link once the customer has moved on
}) {
  return (
    <ol
      aria-label="Checkout progress"
      className="mb-6 flex list-none items-center gap-2 md:mb-8 md:gap-3"
    >
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        const text = (
          <>
            {label}
            {done && <span className="sr-only"> (completed)</span>}
          </>
        );
        return (
          <li
            key={label}
            aria-current={active ? "step" : undefined}
            className="flex items-center gap-2 md:gap-3"
          >
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-[1.5px] font-display text-[12px] font-bold ${
                done
                  ? "border-teal bg-teal text-black"
                  : active
                    ? "border-purple bg-purple text-white"
                    : "border-border text-ink/60"
              }`}
            >
              {done ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              ) : (
                i + 1
              )}
            </span>
            <span
              className={`font-display text-[12px] leading-4 md:text-[14px] ${
                active ? "font-bold text-ink" : "font-medium text-ink/70"
              }`}
            >
              {i === 0 && done && cartHref ? (
                <Link href={cartHref} className="underline underline-offset-4 hover:text-purple">
                  {text}
                </Link>
              ) : (
                text
              )}
            </span>
            {i < STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className={`h-[1.5px] w-4 sm:w-10 ${done ? "bg-teal" : "bg-border"}`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}