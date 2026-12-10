/* =========================================================
   QUIZ CONTENT — from "Quiz Journey, 25% Preview & Purchase Guide"
   (section 3 questions, section 4 shared summary, section 5 previews,
   section 6 markers and prices).

   Rules from the brief: answers are lifestyle context only, never a
   genetic result; no scores, rankings or profile names; no inferring
   metabolism, strength, hair type or deficiency from answers.
   ========================================================= */

export type QodeId = "caffeine" | "muscle" | "hair";

export type StepId =
  | "diet"
  | "stress"
  | "caffeineDrink"
  | "caffeineTiming"
  | "activity"
  | "protein"
  | "washing"
  | "treatments";

export type QuizOption = {
  /** text on the answer button (exact wording from the brief) */
  label: string;
  /** wording in the "Your answers" list; defaults to label */
  summary?: string;
  /** wording used inside the preview sentences */
  phrase: string;
  /** wording used in the shared summary sentence, when it differs from phrase */
  snapshot?: string;
};

export type QuizStep = {
  id: StepId;
  question: string;
  /** helper text shown under the question */
  description?: string;
  /** label used in the "Your answers" list */
  answerLabel: string;
  options: QuizOption[];
};

/* ---------- Microcopy (exact wording from the brief) ---------- */

export const QUIZ_INTRO =
  "A few quick questions about your routine. Your answers help shape a lifestyle preview; they do not reveal your DNA.";

export const PREVIEW_LABEL = "Based on your answers — not your DNA.";

export const GENETICS_NOTE =
  "A genetic test can add selected biological context. It does not tell the whole story, and it cannot predict every outcome.";

export const SHARED_NEXT_STEP =
  "If you want to understand your routine better, consider noting what you eat, how you move and how you feel over a typical week. You can use that record to discuss changes with a qualified professional if needed.";

/* ---------- Questions: shared, then Caffeine, Muscle, Hair ---------- */

export const quizSteps: QuizStep[] = [
  {
    id: "diet",
    question: "Which of these best describes your usual diet?",
    answerLabel: "Usual diet",
    options: [
      { label: "Vegetarian", phrase: "a vegetarian diet" },
      { label: "Eggetarian", phrase: "an eggetarian diet" },
      { label: "Non-vegetarian", phrase: "a non-vegetarian diet" },
      { label: "Vegan", phrase: "a vegan diet" },
    ],
  },
  {
    id: "stress",
    question: "How stressed do you usually feel in a normal week?",
    answerLabel: "Stress in a normal week",
    options: [
      { label: "Rarely", phrase: "said you rarely feel stressed" },
      { label: "Sometimes", phrase: "said you feel stressed sometimes" },
      { label: "Most days", phrase: "said you feel stressed most days" },
    ],
  },
  {
    id: "caffeineDrink",
    question: "What is your main caffeine drink?",
    answerLabel: "Main drink",
    options: [
      { label: "Tea or chai", phrase: "tea or chai is" },
      { label: "Coffee", phrase: "coffee is" },
      { label: "Green tea", phrase: "green tea is" },
      { label: "Energy drinks or colas", phrase: "energy drinks or colas are" },
    ],
  },
  {
    id: "caffeineTiming",
    question: "When do you usually have your last caffeinated drink?",
    answerLabel: "Usual last caffeine timing",
    options: [
      { label: "Before 12 noon", phrase: "before 12 noon" },
      { label: "12 to 4 PM", phrase: "between noon and 4 PM" },
      { label: "4 to 7 PM", phrase: "between 4 and 7 PM" },
      { label: "After 7 PM", phrase: "after 7 PM" },
    ],
  },
  {
    id: "activity",
    question: "Which best describes your main type of activity?",
    answerLabel: "Activity",
    options: [
      {
        label: "Mostly short, strong efforts (lifting/carrying, stairs, quick games)",
        summary: "Mostly short, strong efforts",
        phrase: "mostly short, strong efforts",
      },
      {
        label: "Mostly long steady movement (walking/cycling/standing)",
        summary: "Mostly long, steady movement",
        phrase: "mostly long, steady movement",
      },
      {
        label: "A mix of both",
        summary: "A mix of short, strong efforts and long, steady movement",
        phrase: "a mixed activity pattern",
        snapshot: "a mix of short efforts and longer steady movement",
      },
      {
        label: "Mostly light movement",
        phrase: "mostly light movement",
      },
    ],
  },
  {
    id: "protein",
    question: "How often do you include protein-rich foods in your meals?",
    description:
      "Protein foods can include dal, paneer, curd, eggs, chicken, fish or soya.",
    answerLabel: "Protein-rich foods",
    options: [
      {
        label: "In most meals",
        phrase: "including protein-rich foods in most meals",
      },
      {
        label: "In some meals",
        phrase: "including protein-rich foods in some meals",
      },
      {
        label: "Rarely",
        phrase: "rarely including protein-rich foods",
      },
    ],
  },
  {
    id: "washing",
    question: "How often do you wash your hair?",
    answerLabel: "Hair wash routine",
    options: [
      { label: "Daily", phrase: "washing your hair daily" },
      { label: "Every 2 to 3 days", phrase: "washing your hair every 2–3 days" },
      { label: "Once a week or less", phrase: "washing your hair once a week or less" },
    ],
  },
  {
    id: "treatments",
    question: "How often do you use heat or chemical treatments on your hair?",
    answerLabel: "Heat or chemical treatments",
    options: [
      {
        label: "Rarely or never",
        phrase: "rarely or never using heat or chemical treatments",
      },
      {
        label: "Once or twice a month",
        phrase: "using heat or chemical treatments once or twice a month",
      },
      {
        label: "Weekly or more",
        phrase: "using heat or chemical treatments weekly or more",
      },
    ],
  },
];

/* ---------- Shared summary (brief section 4) ---------- */

type Say = (id: StepId) => string;

export const sharedSummary = (say: Say, snapshot: Say) =>
  `You selected ${say("diet")}, ${say("stress")}, and reported ${say("protein")}. Your activity is ${snapshot("activity")}. These answers give us a starting snapshot of your routine—not a diagnosis or a genetic result.`;

/* ---------- Three previews (brief section 5) + kits (section 6) ---------- */

export type KitOption = { markers: string; price: string; note: string };

export type QodePreview = {
  id: QodeId;
  name: string;
  short: string;
  /** answers listed under "Your answers" */
  answerIds: StepId[];
  /** "What this tells us" — built from the person's own answers */
  tells: (say: Say) => string;
  /** "A small action you can take" */
  action: string;
  /** "What the genetic test may add" */
  genetics: string;
  /** preview call to action sentence */
  cta: string;
  lite: KitOption;
  pro: KitOption;
};

export const qodePreviews: QodePreview[] = [
  {
    id: "caffeine",
    name: "Caffeine Qode",
    short: "Caffeine",
    answerIds: ["caffeineDrink", "caffeineTiming"],
    tells: (say) =>
      `You reported that ${say("caffeineDrink")} your main caffeine source and that your last caffeinated drink is usually ${say("caffeineTiming")}. This is a snapshot of your current habit—not a measure of caffeine metabolism, sleep quality or sensitivity.`,
    action:
      "For a few typical days, note the time and amount of caffeine you have and how your sleep feels. This is a simple observation exercise, not a medical test. If caffeine causes concerning symptoms, seek advice from a qualified healthcare professional.",
    genetics:
      "Caffeine Lite explores the selected CYP1A2 marker. Caffeine Pro includes CYP1A2 plus ADORA2A. These markers are intended to add selected genetic context related to caffeine processing and/or response; they cannot fully determine an individual’s experience.",
    cta: "Your habits are one part of the picture. Explore the Caffeine Qode kit options to learn what selected genetic information may add.",
    lite: { markers: "CYP1A2", price: "₹3,499", note: "Single-marker option" },
    pro: { markers: "CYP1A2 + ADORA2A", price: "₹4,999", note: "Two-marker option" },
  },
  {
    id: "muscle",
    name: "Muscle Qode",
    short: "Muscle",
    answerIds: ["activity", "protein"],
    tells: (say) =>
      `You described ${say("activity")} and reported ${say("protein")}. That does not tell us your strength, muscle-fibre profile, training potential or whether your protein intake is sufficient.`,
    action:
      "For one week, note your main activities, recovery and the protein-containing foods you eat. Keep the record simple and sustainable. If you need a personalised nutrition plan, seek advice from a qualified professional.",
    genetics:
      "Muscle Lite explores the selected ACTN3 marker. Muscle Pro includes ACTN3 plus ACE. These markers do not determine strength, performance, training response or future results on their own.",
    cta: "Your routine matters. Explore the Muscle Qode options to see what selected genetic information may add to your understanding.",
    lite: { markers: "ACTN3", price: "₹3,499", note: "Single-marker option" },
    pro: { markers: "ACTN3 + ACE", price: "₹4,999", note: "Two-marker option" },
  },
  {
    id: "hair",
    name: "Hair Qode",
    short: "Hair",
    answerIds: ["washing", "treatments"],
    tells: (say) =>
      `You reported ${say("washing")} and ${say("treatments")}. These answers describe your routine; they do not establish your natural hair traits, scalp health or likelihood of hair loss.`,
    action:
      "If hair care is a goal, observe changes in breakage, texture or scalp comfort over time. Seek advice from a qualified clinician for persistent or concerning scalp symptoms or hair loss.",
    genetics:
      "Hair Lite explores the selected FGFR2 marker. Hair Pro includes FGFR2 plus EDAR.",
    cta: "Your hair-care routine is one part of the picture. Explore the Hair Qode options to see what selected genetic information may add.",
    lite: { markers: "FGFR2", price: "₹3,499", note: "Single-marker option" },
    pro: { markers: "FGFR2 + EDAR", price: "₹4,999", note: "Two-marker option" },
  },
];