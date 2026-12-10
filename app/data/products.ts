// Single source of truth for cart pricing and display.
// Mirrors CARDS in TestKitCards.tsx and KITS in SimpleTestKitsV2AndBlogs.tsx
// (same ids, images, genes, prices, copy). Prices are numbers (INR, excl. GST).

export type PlanKey = "lite" | "pro";

export type Plan = { genes: string; price: number; desc: string };

export type Product = {
  title: string;
  image: string;
  blurb: string;
  reveal: { title: string; text: string }[];
  plans: Record<PlanKey, Plan>;
};

// Shipping charge in INR. 0 is shown as "Free". Change when the real rule is known.
export const SHIPPING_FEE = 0;

export const CATALOG: Record<string, Product> = {
  muscle: {
    title: "Muscle Qode",
    image: "/test-kits/muscle-qode.png",
    blurb:
      "Explore selected genetic information associated with muscle-related traits and understand the role genetics may play alongside training and lifestyle.",
    reveal: [
      { title: "Muscle Type", text: "Genetic tendency toward power, endurance, or a balanced muscle profile." },
      { title: "Performance Potential", text: "Understand your genetic predisposition to strength and endurance." },
      { title: "Personalized Training", text: "Insights to help optimize workouts, recovery, and fitness routines." },
    ],
    plans: {
      lite: {
        genes: "ACTN3",
        price: 3499,
        desc: "Discover your genetic predisposition to natural muscle type, including power, endurance, or a balanced profile.",
      },
      pro: {
        genes: "ACTN3 + ACE",
        price: 4999,
        desc: "Get a broader genetic muscle performance profile covering muscle type, strength, and endurance potential.",
      },
    },
  },
  caffeine: {
    title: "Caffeine Qode",
    image: "/test-kits/caffeine-qode.png",
    blurb:
      "Explore selected genetic information related to caffeine processing and response, alongside your everyday caffeine habits.",
    reveal: [
      { title: "Caffeine Metabolism", text: "Discover your genetic tendency to process caffeine quickly or slowly." },
      { title: "Caffeine Sensitivity", text: "Understand how your genes may influence your response to caffeine." },
      { title: "Personalized Caffeine Intake", text: "Get insights to help optimize caffeine consumption and support better sleep and energy management." },
    ],
    plans: {
      lite: {
        genes: "CYP1A2",
        price: 3499,
        desc: "Discover your genetic predisposition to caffeine metabolism and understand how efficiently your body may process caffeine.",
      },
      pro: {
        genes: "CYP1A2 + ADORA2A",
        price: 4999,
        desc: "Get a broader genetic profile covering caffeine metabolism, sensitivity, and potential effects on sleep and alertness.",
      },
    },
  },
  hair: {
    title: "Hair Qode",
    image: "/test-kits/hair-qode.png",
    blurb:
      "Explore selected genetic information associated with hair-related traits and put it into context with your hair-care routine.",
    reveal: [
      { title: "Hair Thickness", text: "Genetic tendency toward fine, intermediate, or thick hair." },
      { title: "Hair Texture", text: "Genetic tendency toward straight, wavy, or curly hair." },
      { title: "Personalized Hair Care", text: "Insights to help you choose suitable products and routines." },
    ],
    plans: {
      lite: {
        genes: "FGFR2",
        price: 3499,
        desc: "Discover your genetic predisposition to natural hair strand thickness.",
      },
      pro: {
        genes: "FGFR2 + EDAR",
        price: 4999,
        desc: "Get a broader genetic profile covering hair shape, texture, and strand thickness.",
      },
    },
  },
};

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

// Genes Pro adds on top of Lite, e.g. "ACTN3" -> "ACTN3 + ACE" gives "ACE"
export function extraGenes(lite: string, pro: string) {
  const have = lite.split(" + ");
  return pro
    .split(" + ")
    .filter((g) => !have.includes(g))
    .join(" + ");
}