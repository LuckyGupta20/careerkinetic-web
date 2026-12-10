"use client";

import React, { useEffect, useState } from "react";
import TestKitCards from "@/app/components/sections/TestKitCards";
   import BlogCards from "@/app/components/sections/BlogCards";
   import { useCart } from "@/app/components/cart/CartContext";
   import KitInsights from "@/app/components/sections/KitInsights";

/* ---------------------------------------------------------------
   Blogs (unchanged)
---------------------------------------------------------------- */
type Blog = {
  id: number;
  documentId: string;
  title: string;
  description: string;
  slug: string;
  cover?: {
    url: string;
    alternativeText?: string;
  };
};

/* ---------------------------------------------------------------
   Test kits data (copy taken from the Figma cards + popups)
---------------------------------------------------------------- */
type Test = {
  name: string;
  gene: string;
  desc: string;
  price?: string; // when set, "Prices exclude GST." is shown too
};

type Kit = {
  id: string;
  name: string; // "Hair" -> "Hair Qode"
  cardDesc: string;
  heading: string;
  tagline: string;
  about: string;
  reveal: { title: string; text: string }[];
  why: string[];  
  tests: Test[];
  footerTitle: string;
  footerText: string;
  cardTitle?: string; // only if the card title differs from "<name> Qode"
};

const KITS: Kit[] = [
  {
    id: "hair",
    name: "Hair",
    cardDesc:
      "Unlock your hair’s potential with Hair Qode DNA testing. Discover your natural hair thickness and texture, personalize your hair care routine, and make smarter choices for healthier hair.",
    heading: "Discover Your Hair’s Genetic Profile",
    tagline: "Your DNA. Your Hair. Your Confidence.",
    about:
      "Hair Qode DNA Testing helps you understand your natural hair characteristics, including strand thickness, shape, and texture. Get science-backed genetic insights to personalize your hair care routine and make smarter choices for healthier-looking hair.",
    reveal: [
      { title: "Hair Thickness", text: "Genetic tendency toward fine, intermediate, or thick hair." },
      { title: "Hair Texture", text: "Genetic tendency toward straight, wavy, or curly hair." },
      { title: "Personalized Hair Care", text: "Insights to help you choose suitable products and routines." },
    ],
     why: [                                      // <-- add from here
      "Science-backed genetic insights",
      "Personalized hair care guidance",
      "Easy-to-understand reports",
      "Results in 5–8 working days",
      "Expert consultation",
    ],
    tests: [
      {
        name: "Hair Qode Lite",
        gene: "FGFR2",
        price: "₹3,499",
        desc: "Discover your genetic predisposition to natural hair strand thickness.",
      },
      {
        name: "Hair Qode Pro",
        gene: "FGFR2 + EDAR",
        price: "₹4,999",
        desc: "Get a broader genetic profile covering hair shape, texture, and strand thickness.",
      },
    ],
    footerTitle: "Know Your Qode. Love Your Hair.",
    footerText:
      "Discover what makes your hair unique and take the first step toward smarter hair care.",
  },
  {
    id: "muscle",
    name: "Muscle",
    cardDesc:
      "Unlock your genetic potential with Muscle Qode DNA testing. Discover your natural muscle type, optimize your workouts, reduce injury risks, and achieve your fitness goals with personalized insights.",
    heading: "Discover Your Genetic Fitness Potential",
    tagline: "Your DNA. Your Potential. Train Smarter. Perform Better.",
    about:
      "Muscle Qode DNA Testing helps you understand your natural muscle type, strength, and endurance potential. Get science-backed genetic insights to personalize your workouts, improve performance, and make smarter fitness decisions.",
    reveal: [
      { title: "Muscle Type", text: "Genetic tendency toward power, endurance, or a balanced muscle profile." },
      { title: "Performance Potential", text: "Understand your genetic predisposition to strength and endurance." },
      { title: "Personalized Training", text: "Insights to help optimize workouts, recovery, and fitness routines." },
    ],
        why: [
      "Science-backed genetic insights",
      "Personalized fitness and training guidance",
      "Better understanding of muscle performance potential",
      "Easy-to-understand reports",
      "Results in 5–8 working days",
      "Expert consultation",
    ],
    tests: [
      {
        name: "Muscle Qode Lite",
        gene: "ACTN3",
        price: "₹3,499",
        desc: "Discover your genetic predisposition to natural muscle type, including power, endurance, or a balanced profile.",
      },
      {
        name: "Muscle Qode Pro",
        gene: "ACTN3 + ACE",
        price: "₹4,999",
        desc: "Get a broader genetic muscle performance profile covering muscle type, strength, and endurance potential.",
      },
    ],
    footerTitle: "Know Your Qode. Unlock Your Potential.",
    footerText:
      "Understand your genetic fitness profile and take the first step toward smarter training and better performance.",
  },
  {
    id: "caffeine",
    name: "Caffeine",
    cardTitle: "Caffeine code", // exactly as written in the Figma card
    cardDesc:
      "Unlock your caffeine potential with Caffeine Qode DNA testing. Discover how your body responds to caffeine, optimize your intake, and improve energy, focus, and sleep.",
    heading: "Discover Your Genetic Caffeine Response",
    tagline: "Your DNA. Your Energy. Stay Focused. Perform Better.",
    about:
      "Caffeine Qode DNA Testing helps you understand how your body metabolizes and responds to caffeine. Get science-backed genetic insights to personalize your caffeine intake, support energy and focus, and make smarter lifestyle choices.",
    reveal: [
      { title: "Caffeine Metabolism", text: "Discover your genetic tendency to process caffeine quickly or slowly." },
      { title: "Caffeine Sensitivity", text: "Understand how your genes may influence your response to caffeine." },
      {
        title: "Personalized Caffeine Intake",
        text: "Get insights to help optimize caffeine consumption and support better sleep and energy management.",
      },
    ],
        why: [
      "Science-backed genetic insights",
      "Personalized caffeine consumption guidance",
      "Better understanding of caffeine sensitivity",
      "Easy-to-understand reports",
      "Insights to support energy, focus, and sleep",
    ],
        tests: [
      {
        name: "Caffeine Qode Lite",
        gene: "CYP1A2",
        price: "₹3,499",
        desc: "Discover your genetic predisposition to caffeine metabolism and understand how efficiently your body may process caffeine.",
      },
      {
        name: "Caffeine Qode Pro",
        gene: "CYP1A2 + ADORA2A",
        price: "₹4,999",
        desc: "Get a broader genetic profile covering caffeine metabolism, sensitivity, and potential effects on sleep and alertness.",
      },
    ],
    footerTitle: "Know Your Qode. Fuel Your Focus.",
    footerText:
      "Understand your genetic caffeine response and take the first step toward smarter caffeine consumption and balanced energy.",
  },
];

/* ---------------------------------------------------------------
   Popup
---------------------------------------------------------------- */
function KitModal({
  kit,
  onClose,
  onAddToCart,
}: {
  kit: Kit;
  onClose: () => void;
  onAddToCart: (id: string, plan: "lite" | "pro") => void;
}) {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const test = kit.tests[selected];

  return (
    <div
  className="fixed inset-0 z-[100] flex items-end justify-center bg-[rgba(21,18,28,0.4)] p-4 backdrop-blur-[2px] md:items-center"
  role="presentation"
  onMouseDown={(e) => {
    if (e.target === e.currentTarget) onClose();
  }}
>
     <div
  role="dialog"
  aria-modal="true"
  aria-labelledby="kit-modal-title"
  className="kit-modal relative max-h-[calc(100vh-32px)] w-full overflow-y-auto px-5 pb-6 pt-2.5 max-md:max-w-[390px] max-md:rounded-[24px] md:max-w-[960px] md:p-11"
>
        {/* Mobile drag handle (Figma bottom sheet) */}
        <div
          aria-hidden="true"
          className="mx-auto mb-4 h-1 w-10 rounded-full bg-border md:hidden"
        />

        {/* Title + close */}
        <div className="flex items-center justify-between gap-4 md:gap-6">
          <div>
            <h3
              id="kit-modal-title"
              className="text-[22px] leading-7 font-bold tracking-normal text-ink md:text-[28px] md:leading-[36px]"
            >
              {kit.name} <span className="text-purple">Qode</span>
              <span className="hidden md:inline"> – {kit.heading}</span>
            </h3>
            {/* Mobile: heading goes on its own small line */}
            <p className="mt-1 max-w-none font-display text-[12px] leading-4 font-medium text-ink md:hidden">
              {kit.heading}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet-muted text-white transition-opacity hover:opacity-85"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Desktop only: tagline + about are trimmed on mobile */}
        <p className="mt-[30px] hidden max-w-none font-display text-[16px] leading-6 font-bold text-ink md:block">
          {kit.tagline}
        </p>
        <p className="kit-body mt-2.5 hidden max-w-none text-[15px] leading-[26px] md:block">
          {kit.about}
        </p>

        {/* Tabs: two equal halves on mobile */}
               <KitInsights
          kitId={kit.id}
          name={kit.name}
          reveal={kit.reveal}
          why={kit.why}
        />

                {/* Available tests */}
        <p className="mt-5 mb-2.5 max-w-none font-display text-[13px] leading-[22px] font-bold text-ink md:mt-7 md:mb-3.5 md:text-[15px]">
          Available Tests
        </p>
        <div className="grid grid-cols-2 gap-3 md:gap-5" role="radiogroup" aria-label="Available tests">
          {kit.tests.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="radio"
              aria-checked={selected === i}
              onClick={() => setSelected(i)}
              className={`rounded-xl border-[1.5px] px-3.5 pt-3 pb-3 text-left transition-colors md:border-2 md:bg-white md:px-6 md:pt-[22px] md:pb-5 ${
                selected === i
                  ? "border-lavender bg-lavender-tint"
                  : "border-border bg-white"
              }`}
            >
              <span className="flex flex-col items-start md:flex-row md:justify-between md:gap-4">
                <span className="font-display text-[13px] leading-[18px] font-bold text-ink md:text-[16px] md:leading-[22px]">
                  <span className="md:hidden">{t.name.split(" ").pop()}</span>
                  <span className="hidden md:inline">{t.name}</span>
                </span>
                {t.price && (
                  <span className="mt-1 font-display text-[20px] leading-[26px] font-bold text-ink md:mt-0 md:leading-[22px]">
                    {t.price}
                  </span>
                )}
              </span>
              <span className="mt-1.5 block text-[11px] leading-4 font-medium text-purple md:mt-2.5 md:text-[12px] md:leading-[18px]">
                {t.gene}
              </span>
              {/* Description + GST note live on desktop cards only */}
              <span className="kit-body mt-2.5 hidden text-[13px] leading-[21px] md:block">{t.desc}</span>
              {t.price && (
                <span className="mt-2 hidden text-[11px] leading-4 text-ink-muted italic md:block">
                  Prices exclude GST.
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-4 flex flex-col gap-5 md:mt-7 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="hidden md:block">
            <p className="max-w-none font-display text-[16px] leading-[22px] font-bold text-ink">
              {kit.footerTitle}
            </p>
            <p className="kit-body mt-1.5 max-w-[590px] text-[13px] leading-[21px]">{kit.footerText}</p>
          </div>

          <div className="flex w-full flex-col items-center gap-2 md:w-auto">
            <button
              type="button"
              onClick={() => {
                onAddToCart(kit.id, selected === 0 ? "lite" : "pro");
                onClose();
              }}
              className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center rounded-full bg-purple px-7 font-display text-[15px] font-medium text-white transition-[filter] hover:brightness-110 md:min-h-[50px] md:w-auto md:text-[16px]"
            >
              Get {test.name}
            </button>
            {test.price && (
              <p className="max-w-none text-[11px] leading-4 text-ink-muted italic md:hidden">
                Prices exclude GST.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   Section
---------------------------------------------------------------- */
export function SimpleTestKits() {
  const { addItem } = useCart();
  const [activeKit, setActiveKit] = useState<Kit | null>(null);

  return (
    <>
      <section
        id="test-kits"
        className="bg-white py-14 md:py-20"
        aria-labelledby="test-kits-heading"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5">
          <h2
            id="test-kits-heading"
            className="text-center text-[32px] leading-[38px] font-bold tracking-normal text-ink-strong md:text-[36px] md:leading-[44px] md:tracking-[-0.02em]"
          >
            Start with your Qode.
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-center font-plex text-[16px] leading-6 text-ink/85 md:text-[18px] md:leading-7">
            Every person has a different story. Choose an area of your biology you’d like to explore.
          </p>

          <div className="mt-10 md:mt-12">
            <TestKitCards
              onLearnMore={(id) =>
                setActiveKit(KITS.find((k) => k.id === id) ?? null)
              }
              onAddToCart={(id, plan) => addItem(id, plan)}
            />
          </div>
        </div>
      </section>

      {activeKit && (
        <KitModal
          key={activeKit.id}
          kit={activeKit}
          onClose={() => setActiveKit(null)}
          onAddToCart={(id, plan) => addItem(id, plan)}
        />
      )}
    </>
  );
}

// export default function SimpleTestKitsV2AndBlogs({
//   children,
// }: {
//   children?: React.ReactNode;
// }) {
//   const [blogs, setBlogs] = useState<Blog[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function fetchBlogs() {
//       try {
//         const response = await fetch(
//           `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/articles?populate=cover`
//         );

//         if (!response.ok) {
//           throw new Error(`Failed to fetch blogs: ${response.status}`);
//         }

//         const result = await response.json();
//         setBlogs(result.data || []);
//       } catch (error) {
//         console.error("Error fetching blogs:", error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchBlogs();
//   }, []);

//   return (
//     <>
//       {children}

//       <section
//         id="blogs"
//         className="bg-black/5 py-20 md:py-28"
//         aria-labelledby="blogs-heading"
//       >
//         <div className="mx-auto w-full max-w-[1248px] px-6">
//           <h2
//             id="blogs-heading"
//             className="text-center font-display text-[36px] font-bold leading-[44px] text-purple"
//           >
//             Blogs
//           </h2>

//           <div className="mt-12 md:mt-[76px]">
//             <BlogCards blogs={blogs} loading={loading} />
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

export default function SimpleTestKitsV2AndBlogs({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <>
      {children}

      <section
  id="blogs"
  className="scroll-mt-[100px] bg-white pt-20 pb-12 md:pt-28 md:pb-16"
  aria-labelledby="blogs-heading"
>
        <div className="mx-auto w-full max-w-[1450px] px-6">
          <h2
            id="blogs-heading"
            className="text-center font-display text-[36px] font-bold leading-[44px] text-purple"
          >
            Blogs
          </h2>

          <div className="mt-12 md:mt-[76px]">
            <BlogCards />
          </div>
        </div>
      </section>
    </>
  );
}