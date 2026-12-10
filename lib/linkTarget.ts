/**
 * Opens separate informational/content routes (e.g. /about, /blogs, legal pages)
 * in a new browser tab while keeping home (`/`), same-page anchor links (`/#...`,
 * `#...`), and cart/checkout flow in the current tab.
 */
export function getNewTabProps(href: string) {
  const isSameTab =
    href === "/" ||
    href.startsWith("/#") ||
    href.startsWith("#") ||
    href.startsWith("/cart") ||
    href.startsWith("/checkout");

  if (isSameTab) {
    return {} as const;
  }

  return {
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;
}
