import type { Metadata } from "next";
import { getShareData } from "@/lib/quizShare";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

type Props = { searchParams: Promise<{ a?: string; q?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { a, q } = await searchParams;
  const data = getShareData(a, q);
const title = data
  ? `My ${data.preview.name} preview | MyBodyQode`
  : "Find Your Qode | MyBodyQode";
const short = data ? data.rows.slice(2).map((r) => r.value).join(" · ") : "";
const description = data
  ? `${short}. Based on my answers, not my DNA.`
  : "A quick lifestyle preview based on routine answers, not DNA. Take the quiz and find yours.";
  const image = `${SITE}/api/share-image?a=${encodeURIComponent(a ?? "")}&q=${encodeURIComponent(q ?? "")}`;

  return {
    metadataBase: new URL(SITE),
    robots: { index: false },
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: image, width: 1080, height: 1080 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default function SharePage() {
  return (
    <>
      {/* Redirects immediately while the page loads, so no content flashes first */}
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace("/#quiz");`,
        }}
      />
      <noscript>
        <p style={{ padding: 24, textAlign: "center" }}>
          <a href="/">Go to MyBodyQode</a>
        </p>
      </noscript>
    </>
  );
}