
/* =========================================================
   Strapi helpers for blog listing and blog detail pages
========================================================= */

export const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

export const STRAPI_API_TOKEN = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;

export function strapiHeaders(): HeadersInit {
  return STRAPI_API_TOKEN
    ? { Authorization: `Bearer ${STRAPI_API_TOKEN}` }
    : {};
}

export type StrapiMedia = {
  url?: string | null;
  alternativeText?: string | null;
  data?: StrapiMedia | null;
  attributes?: StrapiMedia | null;
};

export type BlogItem = {
  id?: number;
  documentId?: string;
  title: string;
  slug: string;
  description?: string | null;
  category?: unknown;
  cover?: StrapiMedia | null;
  blocks?: Array<Record<string, unknown>>;
  publishedAt?: string | null;
};

function unwrap<T>(value: T | { data?: T | null } | null | undefined): T | null {
  if (!value) return null;

  if (
    typeof value === "object" &&
    "data" in value &&
    !("url" in value)
  ) {
    return ((value as { data?: T | null }).data ?? null) as T | null;
  }

  return value as T;
}

export function strapiMedia(
  value?: string | StrapiMedia | null
): string {
  if (!value) return "";

  const media =
    typeof value === "string"
      ? value
      : unwrap(value);

  const url =
    typeof media === "string"
      ? media
      : media?.url ?? media?.attributes?.url;

  if (!url) return "";

  return url.startsWith("http")
    ? url
    : `${STRAPI_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function getCategoryName(category: unknown): string {
  if (!category) return "Health & Wellness";

  if (typeof category === "string") return category;

  const value = category as Record<string, unknown>;
  const nested = value.data as Record<string, unknown> | undefined;
  const attributes = value.attributes as Record<string, unknown> | undefined;

  const name =
    value.name ??
    attributes?.name ??
    (nested?.name as string | undefined) ??
    ((nested?.attributes as Record<string, unknown> | undefined)?.name);

  return typeof name === "string" && name.trim()
    ? name
    : "Health & Wellness";
}

function normalizeArticle(item: Record<string, unknown>): BlogItem {
  const cover = unwrap(item.cover as StrapiMedia | null);
  const category = unwrap(item.category as Record<string, unknown> | null);

  return {
    id: item.id as number | undefined,
    documentId: item.documentId as string | undefined,
    title: String(item.title ?? ""),
    slug: String(item.slug ?? ""),
    description: (item.description as string | null) ?? "",
    category,
    cover,
    blocks: Array.isArray(item.blocks)
      ? (item.blocks as Array<Record<string, unknown>>)
      : [],
    publishedAt: (item.publishedAt as string | null) ?? null,
  };
}

async function fetchArticles(url: string): Promise<BlogItem[]> {
  const response = await fetch(url, {
    cache: "no-store",
    headers: strapiHeaders(),
  });

  if (!response.ok) {
    throw new Error(
      `Strapi articles request failed: ${response.status}`
    );
  }

  const json = await response.json();
  const items = Array.isArray(json.data) ? json.data : [];

  return items
    .map((item: Record<string, unknown>) => normalizeArticle(item))
    .filter((item: BlogItem) => item.title && item.slug);
}

export async function getArticles({
  limit = 9,
  excludeSlug,
}: {
  limit?: number;
  excludeSlug?: string;
} = {}): Promise<BlogItem[]> {
  const query = new URLSearchParams({
    "pagination[limit]": String(limit),
    "sort[0]": "publishedAt:desc",
    "populate": "*",
  });

  if (excludeSlug) {
    query.set("filters[slug][$ne]", excludeSlug);
  }

  return fetchArticles(`${STRAPI_URL}/api/articles?${query.toString()}`);
}

export async function getArticleBySlug(
  slug: string
): Promise<BlogItem | null> {
  const query = new URLSearchParams({
    "filters[slug][$eq]": slug,
    "populate": "*",
  });

  const articles = await fetchArticles(
    `${STRAPI_URL}/api/articles?${query.toString()}`
  );

  return articles[0] ?? null;
}
