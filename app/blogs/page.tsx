import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import { BlogCard } from "@/app/components/sections/BlogCards";
import { getArticles, type BlogItem } from "@/lib/strapi";
import { getSeo } from "@/lib/seo";

export function generateMetadata() { return getSeo("blogs"); }

export const dynamic = "force-dynamic";

async function getAllBlogs(): Promise<BlogItem[]> {
  try {
    return await getArticles({ limit: 100 });
  } catch (error) {
    console.error("Unable to load blogs:", error);
    return [];
  }
}

export default async function BlogsPage() {
  const blogs = await getAllBlogs();

  return (
    <>
      <Header />

      <main id="main-content" className="bg-white pt-16 lg:pt-[100px]">
        <section
          className="mx-auto w-full max-w-[1248px] px-6 pb-20 pt-12 md:pt-16"
          aria-labelledby="blogs-heading"
        >
          <h1
            id="blogs-heading"
            className="text-center font-display text-[36px] font-bold leading-none tracking-normal text-purple"
          >
            Blogs
          </h1>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-[76px] lg:grid-cols-3 lg:gap-[43px]">
            {blogs.map((blog) => (
              <BlogCard key={blog.documentId || blog.slug} blog={blog} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}