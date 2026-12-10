import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import { BlogCard } from "@/app/components/sections/BlogCards";
import {
  getArticleBySlug,
  getArticles,
  getCategoryName,
  strapiMedia,
  type BlogItem,
} from "@/lib/strapi";
import { getArticleSeo } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

/* Only http(s) and site-relative image URLs are rendered. */
function isSafeImageUrl(url: string): boolean {
  return /^(https?:\/\/|\/)/i.test(url);
}

/* ![alt](url) → <img>. Returns null for unsafe URLs. */
function renderMarkdownImage(
  alt: string,
  src: string,
  key: string | number,
  className = "h-auto max-w-full rounded-[12px]"
): ReactNode {
  if (!isSafeImageUrl(src)) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img key={key} src={src} alt={alt} loading="lazy" className={className} />
  );
}

/* ![alt](url), **bold**, *italic* and [text](url) inside markdown text */
function renderInlineMarkdown(text: string): ReactNode[] {
  return text
    .split(
      /(!\[[^\]]*\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g
    )
    .map((part, i) => {
      let m: RegExpMatchArray | null;

      if ((m = part.match(/^!\[([^\]]*)\]\(([^)]+)\)$/))) {
        return renderMarkdownImage(m[1], m[2].trim(), i);
      }
      if ((m = part.match(/^\*\*(.+)\*\*$/))) {
        return <strong key={i}>{m[1]}</strong>;
      }
      if ((m = part.match(/^\*(.+)\*$/))) {
        return <em key={i}>{m[1]}</em>;
      }
      if ((m = part.match(/^\[(.+?)\]\((.+?)\)$/))) {
        return (
          <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">
            {m[1]}
          </a>
        );
      }
      return part;
    });
}

/* Render inline Strapi rich-text nodes if the field returns an array. */
function renderInline(children: any[] = []): ReactNode[] {
  return children.map((child, index) => {
    if (child.type === "link") {
      return (
        <a
          key={index}
          href={child.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {renderInline(child.children)}
        </a>
      );
    }

    let content: ReactNode = child.text ?? "";

    if (child.bold) content = <strong>{content}</strong>;
    if (child.italic) content = <em>{content}</em>;
    if (child.underline) content = <u>{content}</u>;
    if (child.code) content = <code>{content}</code>;

    return <span key={index}>{content}</span>;
  });
}

/* Render structured rich-text blocks, when Strapi returns an array. */
function renderStructuredText(items: any[]): ReactNode[] {
  return items.map((item, index) => {
    switch (item.type) {
      case "heading": {
        const Tag = item.level === 1 || item.level === 2 ? "h2" : "h3";
        return <Tag key={index}>{renderInline(item.children)}</Tag>;
      }

      case "paragraph":
        return <p key={index}>{renderInline(item.children)}</p>;

      case "list": {
        const Tag = item.format === "ordered" ? "ol" : "ul";

        return (
          <Tag key={index}>
            {item.children?.map((child: any, childIndex: number) => (
              <li key={childIndex}>
                {child.type === "list"
                  ? renderStructuredText([child])
                  : renderInline(child.children)}
              </li>
            ))}
          </Tag>
        );
      }

      case "quote":
        return (
          <blockquote key={index}>{renderInline(item.children)}</blockquote>
        );

      default:
        return null;
    }
  });
}

/* Convert Markdown saved in Strapi's body field into HTML elements.
   Handles headings, paragraphs, bullets, numbered lists, images and inline bold/italic/links. */
function renderMarkdown(body: string): ReactNode[] {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const output: ReactNode[] = [];
  let paragraph: string[] = [];
  let listItems: string[] = [];
  let orderedList = false;

  const flushParagraph = () => {
    if (!paragraph.length) return;

    output.push(
      <p key={`p-${output.length}`}>
        {renderInlineMarkdown(paragraph.join(" ").trim())}
      </p>
    );
    paragraph = [];
  };

  const flushList = () => {
    if (!listItems.length) return;

    const Tag = orderedList ? "ol" : "ul";

    output.push(
      <Tag key={`list-${output.length}`}>
        {listItems.map((item, index) => (
          <li key={index}>{renderInlineMarkdown(item)}</li>
        ))}
      </Tag>
    );

    listItems = [];
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      return;
    }

    /* A line that is only an image becomes a full-width <figure> */
    const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);

    if (image) {
      flushParagraph();
      flushList();

      const img = renderMarkdownImage(
        image[1],
        image[2].trim(),
        "img",
        "h-auto w-full rounded-[12px] object-cover"
      );
      if (img) {
        output.push(<figure key={`figure-${output.length}`}>{img}</figure>);
      }
      return;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);

    if (heading) {
      flushParagraph();
      flushList();

      const level = heading[1].length;
      const Tag = level === 1 || level === 2 ? "h2" : "h3";

      output.push(<Tag key={`heading-${output.length}`}>{heading[2]}</Tag>);
      return;
    }

    const bullet = line.match(/^[-*+]\s+(.+)$/);
    const numbered = line.match(/^\d+[.)]\s+(.+)$/);

    if (bullet || numbered) {
      flushParagraph();

      const isOrdered = Boolean(numbered);
      if (listItems.length && orderedList !== isOrdered) {
        flushList();
      }

      orderedList = isOrdered;
      listItems.push((bullet ?? numbered)![1]);
      return;
    }

    flushList();
    paragraph.push(line);
  });

  flushParagraph();
  flushList();

  return output;
}

function renderTitle(title: string): ReactNode {
  return title.split(/(\bCode\b)/).map((part, index) =>
    part === "Code" ? (
      <span key={index} className="text-purple">
        {part}
      </span>
    ) : (
      part
    )
  );
}

function renderBody(body: unknown): ReactNode {
  if (typeof body === "string") {
    return renderMarkdown(body);
  }

  if (Array.isArray(body)) {
    return renderStructuredText(body);
  }

  return null;
}

function getMediaFromBlock(block: Record<string, any>) {
  return (
    block.media?.data?.attributes ??
    block.media?.data ??
    block.media?.attributes ??
    block.media ??
    block.image?.data?.attributes ??
    block.image?.data ??
    block.image?.attributes ??
    block.image ??
    null
  );
}

async function getRecommended(slug: string): Promise<BlogItem[]> {
  try {
    const articles = await getArticles({ limit: 9, excludeSlug: slug });
    return articles.slice(0, 3);
  } catch (error) {
    console.error("Unable to load recommended blogs:", error);
    return [];
  }
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return getArticleSeo(slug);
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;

  let article: BlogItem | null = null;

  try {
    article = await getArticleBySlug(slug);
  } catch (error) {
    console.error("Unable to load article from Strapi:", error);
    throw new Error(
      "Could not load this blog from Strapi. Check the Strapi server and API permissions."
    );
  }

  if (!article) notFound();

  const recommended = await getRecommended(slug);
  const cover = strapiMedia(article.cover);

  return (
    <>
      <Header />

      <main id="main-content" className="bg-white pt-16 lg:pt-[100px]">
<article className="mx-auto w-full max-w-[1126px] px-5 pb-16 pt-6 md:px-8 md:pt-10 lg:pt-16">          
  <Link
            href="/#blogs"
            className="inline-flex items-center gap-2 font-display text-[14px] font-medium text-purple transition-colors hover:opacity-75"
          >
            <span aria-hidden="true">←</span>
            Back to blogs
          </Link>

          <p className="mt-8 font-display text-[11px] font-medium uppercase leading-4 tracking-[0.04em] text-purple">
            {getCategoryName(article.category)}
          </p>

          <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.2] tracking-normal text-ink md:text-[40px] md:leading-[1.2]">
            {renderTitle(article.title)}
          </h1>

          {cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cover}
              alt={article.cover?.alternativeText || article.title}
              className="mt-6 block aspect-[2.57/1] w-full rounded-2xl object-cover"
            />
          )}
          {/* Description + blocks, in the order they appear in Strapi */}
          <div className="blog-prose mt-6 md:mt-8">
            {article.description && <p>{article.description}</p>}

            {article.blocks?.map((block, index) => {
              const component = String(block.__component ?? "");

              if (component.includes("rich-text")) {
                return (
                  <div key={`${component}-${index}`}>
                    {renderBody(block.body)}
                  </div>
                );
              }

              if (component.includes("media")) {
                const media = getMediaFromBlock(block);
                const src = strapiMedia(media);

                if (!src) return null;

                return (
                  <figure key={`${component}-${index}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={media?.alternativeText || article.title}
                      className="h-auto w-full rounded-[12px] object-cover"
                    />
                    {media?.caption && (
                      <figcaption className="mt-2 text-sm text-ink">
                        {media.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              return null;
            })}
          </div>

          {/* Figma CTA */}
          <div className="mt-8 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
            <div className="hidden sm:block">
              <p className="font-display text-[16px] font-bold leading-6 text-ink">
                Know Your Qode.
              </p>
              <p className="mt-1 font-plex text-[14px] leading-5 text-ink">
                Discover what your body is really telling you.
              </p>
            </div>

            <Link
              href="/#quiz"
              className="inline-flex h-12 shrink-0 items-center justify-center self-start rounded-full 	bg-purple px-7 font-display text-[14px] font-medium text-white transition-[filter] hover:brightness-110 sm:h-10 sm:self-auto sm:px-6"
            >
              Take the DNA Quiz
            </Link>
          </div>

          {recommended.length > 0 && (
            <section className="mt-10 border-t border-border pt-8">
              <h2 className="mb-5 font-display text-[20px] font-bold leading-7 tracking-normal text-ink">
                Recommended Blogs
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recommended.map((blog) => (
                  <BlogCard
                    key={blog.documentId || blog.slug}
                    blog={blog}
                    compact
                  />
                ))}
              </div>
            </section>
          )}
        </article>
      </main>

      <Footer />
    </>
  );
}