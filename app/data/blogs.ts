export type Blog = {
  slug: string;
  category: string;
  title: string;
  description: string;
  image: string;
};

export const BLOGS: Blog[] = [
  {
    slug: "your-body-has-a-code",
    category: "Health & Wellness",
    title: "Your Body Has a Code: How to Understand What Your Body Really Needs",
    description:
      "Your body communicates through energy levels, sleep patterns, mood, and everyday habits. Discover how to recognize these signals and make better choices for your overall well-being.",
    image: "/images/blogs/blog-1.png",
  },
  {
    slug: "eat-for-your-genes",
    category: "Health & Wellness",
    title: "Eat for Your Genes: How Nutrition Can Be Personal",
    description:
      "Your body communicates through energy levels, sleep patterns, mood, and everyday habits. Discover how to recognize these signals and make better choices for your overall well-being.",
    image: "/images/blogs/blog-2.png",
  },
  {
    slug: "your-body-has-a-code-3",
    category: "Health & Wellness",
    title: "Your Body Has a Code: How to Understand What Your Body Really Needs",
    description:
      "Your body communicates through energy levels, sleep patterns, mood, and everyday habits. Discover how to recognize these signals and make better choices for your overall well-being.",
    image: "/images/blogs/blog-3.png",
  },
];