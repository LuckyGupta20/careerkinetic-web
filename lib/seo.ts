import type { Metadata } from "next";
import { STRAPI_URL, strapiHeaders, getArticleBySlug } from "@/lib/strapi";

type SeoComponent = {
  metaTitle?: string | null;
  metaDescription?: string | null;
};

type Fallback = { title: string; description: string };

const SEO_SOURCES = {
  home: {
    endpoint: "home-page",
    field: "seo",
    fallback: {
      title: "MyBodyQode",
      description:
        "MyBodyQode is a DNA-based wellness platform. Take a simple at-home DNA test kit and get personalized insights on nutrition, fitness and lifestyle.",
    },
  },
  about: {
    endpoint: "about",
    field: "seo",
    fallback: {
      title: "About Us",
      description:
        "Learn how MyBodyQode makes genetic information easy to understand, with lab testing, genetic counselling support and responsible data handling.",
    },
  },
  blogs: {
    endpoint: "blogs-page",
    field: "seo",
    fallback: {
      title: "Blogs | MyBodyQode",
      description:
        "Read MyBodyQode articles on DNA testing, genetics, nutrition, fitness and everyday wellness, explained in simple, evidence-based language.",
    },
  },
  cart: {
    endpoint: "cart-page",
    field: "seo",
    fallback: {
      title: "Your cart | MyBodyQode",
      description: "Review the items in your MyBodyQode cart before checkout.",
    },
  },
  checkout: {
    endpoint: "checkout-page",
    field: "seo",
    fallback: {
      title: "Checkout | MyBodyQode",
      description: "Complete your MyBodyQode order securely.",
    },
  },
  global: {
    endpoint: "global",
    field: "defaultSeo",
    fallback: {
      title: "MyBodyQode - Your BioIndividual Blueprint for Optimal Health",
      description:
        "Discover your unique genetic blueprint with MyBodyQode. DNA-based personalized wellness insights for nutrition, fitness, and lifestyle optimization.",
    },
  },
} as const satisfies Record<
  string,
  { endpoint: string; field: string; fallback: Fallback }
>;

export type SeoPage = keyof typeof SEO_SOURCES;

const ARTICLE_FALLBACK: Fallback = {
  title: "Blog | MyBodyQode",
  description:
    "Read this article on the MyBodyQode blog for DNA-based wellness insights.",
};

// Next.js uses this error internally to mark a page as dynamic. It must be re-thrown.
function isDynamicUsage(error: unknown): boolean {
  return (error as { digest?: string } | null)?.digest === "DYNAMIC_SERVER_USAGE";
}

export async function getSeo(page: SeoPage): Promise<Metadata> {
  const { endpoint, field, fallback } = SEO_SOURCES[page];

  try {
    const res = await fetch(`${STRAPI_URL}/api/${endpoint}?pLevel=5`, {
      cache: "no-store",
      headers: strapiHeaders(),
    });

    if (!res.ok) {
      console.error(`[seo] ${endpoint} returned ${res.status}, using fallback`);
      return fallback;
    }

    const seo: SeoComponent | undefined = (await res.json())?.data?.[field];

    return {
      title: seo?.metaTitle || fallback.title,
      description: seo?.metaDescription || fallback.description,
    };
  } catch (error) {
    if (isDynamicUsage(error)) throw error;
    console.error(`[seo] failed to load ${endpoint}, using fallback`, error);
    return fallback;
  }
}

export async function getArticleSeo(slug: string): Promise<Metadata> {
  try {
    const article = await getArticleBySlug(slug);
    if (!article) return ARTICLE_FALLBACK;

    return {
      title: article.title || ARTICLE_FALLBACK.title,
      description: article.description || ARTICLE_FALLBACK.description,
    };
  } catch (error) {
    if (isDynamicUsage(error)) throw error;
    console.error(`[seo] failed to load article ${slug}, using fallback`, error);
    return ARTICLE_FALLBACK;
  }
}