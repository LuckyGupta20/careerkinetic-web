import Link from "next/link";
import Image from "next/image";
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import { getNewTabProps } from "@/lib/linkTarget";
import { getSeo } from "@/lib/seo";

export function generateMetadata() { return getSeo("about"); }

/* Home-page sections are linked with "/#id" so they work from /about too.
   The science-and-testing and qodai routes do not exist yet: build them or repoint these. */
const LINKS = {
  kits: "/#test-kits",
  quiz: "/#quiz",
  science: "/science-and-testing",
  lab: "/science-and-testing#laboratory",
  accreditation: "/science-and-testing#accreditation",
  team: "/science-and-testing#team",
  limits: "/science-and-testing#limitations",
  privacy: "/privacy-policy",
  qodai: "/#qodai",
};

const heading = "font-heading text-ink-strong tracking-[-0.02em] text-balance";
const body = "text-[16px] leading-[26px] text-ink-body";

/* ---------- Small building blocks ---------- */

function PrimaryCta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} {...getNewTabProps(href)} className="btn btn-primary">
      {children}
    </Link>
  );
}

function SecondaryCta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} {...getNewTabProps(href)} className="btn btn-secondary">
      {children}
    </Link>
  );
}

function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-10 ${className}`}>
      {children}
    </div>
  );
}

/* ---------- Page ---------- */

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="bg-white pt-16 lg:pt-[100px]">
        <Hero />
        <WhyWeExist />
        <WhatWeDo />
        <Qodes />
        <HowItWorks />
        <Trust />
        <India />
        <Vision />
        <Beliefs />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}

/* ---------- 1. Hero ---------- */

function Hero() {
  const questions = [
    { q: "Why does coffee affect people differently?", tone: "bg-pastel-mint" },
    { q: "Why do two people on the same workout get different results?", tone: "bg-pastel-sky" },
    { q: "Why doesn't the same advice work equally well for everyone?", tone: "bg-pastel-blush" },
  ];

  return (
    <section className="pt-12 pb-16 md:pt-16 md:pb-24" aria-labelledby="about-hero">
      <Wrap className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <h1
            id="about-hero"
            className={`${heading} text-[40px] font-extrabold leading-[44px] md:text-[56px] md:leading-[60px]`}
          >
            Your body is unique. Understanding it should be simple.
          </h1>
          <p className={`${body} mt-6 text-[18px] leading-[30px]`}>
            Your body has its own story. MyBodyQode helps you explore selected genetic
            insights alongside your lifestyle and personal goals, so you can make more
            informed everyday choices.
          </p>
          <p className={`${body} mt-4`}>
            You don’t need to understand genetics to get started. That’s what we’re here
            to help with.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryCta href={LINKS.kits}>Explore Test Kits</PrimaryCta>
            <SecondaryCta href={LINKS.quiz}>Find Your Qode</SecondaryCta>
          </div>
        </div>

        {/* Everyday questions, as the conversations people already have */}
        <ul className="flex list-none flex-col gap-3" aria-label="Questions we hear every day">
          {questions.map((item, i) => (
            <li
              key={item.q}
              className={`${item.tone} max-w-[420px] rounded-[24px] px-6 py-5 font-heading text-[18px] font-semibold leading-[26px] text-ink-strong ${
                i === 1 ? "lg:ml-12" : i === 2 ? "lg:ml-6" : ""
              } ${i === 0 ? "rounded-bl-[6px]" : i === 1 ? "rounded-br-[6px]" : "rounded-bl-[6px]"}`}
            >
              {item.q}
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/* ---------- 2. Why we exist ---------- */

function WhyWeExist() {
  return (
    <section className="bg-mist py-16 md:py-24" aria-labelledby="why-heading">
      <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <h2
          id="why-heading"
          className={`${heading} text-[30px] font-extrabold leading-[36px] md:text-[40px] md:leading-[46px]`}
        >
          Because your body deserves more than guesswork.
        </h2>
        <div className="space-y-5">
          <p className={body}>
            Every day we hear advice about fitness, food, caffeine, sleep and personal
            care. One person recommends a routine, another recommends a different one,
            and social media adds even more opinions.
          </p>
          <p className="font-heading text-[20px] font-semibold leading-[28px] text-ink-strong">
            But how do you know what is worth exploring for yourself?
          </p>
          <p className={body}>
            We believe a better starting point is understanding yourself. Your genes are
            one part of your story. Your habits, environment, experiences and daily
            choices matter too.
          </p>
          <p className={body}>
            We created MBQ to make selected biological information easier to understand
            and more relevant to everyday life: from confusion to understanding, and from
            understanding to more informed choices.
          </p>
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- 3. What we do ---------- */

function WhatWeDo() {
  const items = [
    {
      title: "Understand your biology",
      text: "Explore selected genetic information related to muscle traits, caffeine processing and hair characteristics.",
      bar: "border-teal",
    },
    {
      title: "Add your personal context",
      text: "Your questionnaire responses, lifestyle, experiences and goals help put the information into context.",
      bar: "border-periwinkle",
    },
    {
      title: "Make information meaningful",
      text: "We explain your results in simpler language: what they may mean, what they cannot tell you and what you may want to explore next.",
      bar: "border-purple",
    },
  ];

  return (
    <section className="py-16 md:py-24" aria-labelledby="what-heading">
      <Wrap>
        <h2
          id="what-heading"
          className={`${heading} max-w-[720px] text-[30px] font-extrabold leading-[36px] md:text-[40px] md:leading-[46px]`}
        >
          We make biological information easier to understand.
        </h2>
        <p className="mt-3 font-tagline text-[20px] font-medium italic text-ink">
          Understand. Explore. Apply.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {items.map((it) => (
            <div key={it.title} className={`border-l-4 ${it.bar} pl-5`}>
              <h3 className="font-heading text-[20px] font-bold leading-[28px] text-ink-strong">
                {it.title}
              </h3>
              <p className={`${body} mt-2`}>{it.text}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-[640px] text-[16px] leading-[26px] text-ink-strong">
          We don’t believe one test can explain everything about a person. We believe
          better information can help you ask better questions.
        </p>
      </Wrap>
    </section>
  );
}

/* ---------- 5. Qodes ---------- */

function Qodes() {
  const qodes = [
    {
      name: "Muscle Qode",
      text: "Curious about your muscle-related traits and training? Explore selected genetic information alongside your training experience and fitness goals.",
      image: "/test-kits/muscle-qode.png",
      dot: "bg-teal",
    },
    {
      name: "Caffeine Qode",
      text: "Ever wondered why people respond differently to coffee? Explore selected genetic information on caffeine processing alongside your habits and sleep context.",
      image: "/test-kits/caffeine-qode.png",
      dot: "bg-periwinkle",
    },
    {
      name: "Hair Qode",
      text: "Interested in your hair characteristics? Explore selected genetic information associated with hair traits alongside your observations and hair-care context.",
      image: "/test-kits/hair-qode.png",
      dot: "bg-purple",
    },
  ];

  return (
    <section className="bg-mist py-16 md:py-24" aria-labelledby="qodes-heading">
      <Wrap>
        <h2
          id="qodes-heading"
          className={`${heading} text-[30px] font-extrabold leading-[36px] md:text-[40px] md:leading-[46px]`}
        >
          Start with what you want to understand.
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {qodes.map((q) => (
            <Link
              key={q.name}
              href={LINKS.kits}
              className="group flex flex-col rounded-[16px] border-[1.5px] border-lavender-light bg-white p-5 transition-shadow hover:border-purple hover:shadow-md"
            >
              <Image
                src={q.image}
                alt={`${q.name} DNA test kit`}
                width={333}
                height={333}
                className="aspect-square w-full rounded-[16px] object-cover"
              />
              <h3 className="mt-5 flex items-center gap-2 font-heading text-[22px] font-bold leading-[28px] text-ink-strong">
                <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${q.dot}`} />
                {q.name}
              </h3>
              <p className={`${body} mt-2 flex-1`}>{q.text}</p>
              <span className="mt-5 text-[15px] font-semibold text-purple group-hover:text-magenta">
                View test kits →
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-8 max-w-[640px] text-[14px] leading-[22px] text-ink-muted">
          Each Qode explores a specific area. Genetic findings do not determine your
          future or guarantee a particular result.
        </p>
        <div className="mt-6">
          <PrimaryCta href={LINKS.kits}>Compare Test Kits</PrimaryCta>
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- 4. How it works ---------- */

function HowItWorks() {
  const steps = [
    ["Choose your Qode", "Explore the available test kits and pick the area you are curious about."],
    ["Collect your sample at home", "Follow the kit instructions to collect a cheek-swab sample."],
    ["Answer a few questions", "Share relevant lifestyle information through the questionnaire."],
    [
      "Receive your report",
      "Delivered through WhatsApp within the stated 5–8 working-day turnaround, subject to applicable processing conditions.",
    ],
    [
      "Understand your results",
      "Explore your report and the support included with your package. Expert consultation and QodAI Early Access are available per the applicable package terms.",
    ],
  ];

  return (
    <section className="py-16 md:py-24" aria-labelledby="how-heading">
      <Wrap>
        <h2
          id="how-heading"
          className={`${heading} text-[30px] font-extrabold leading-[36px] md:text-[40px] md:leading-[46px]`}
        >
          Simple to start. Easier to understand.
        </h2>

        <ol className="mt-12 grid list-none gap-8 lg:grid-cols-5 lg:gap-6">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex gap-4 lg:flex-col lg:gap-3">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 flex-none place-items-center rounded-full bg-brand-gradient font-heading text-[16px] font-bold text-white"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-heading text-[18px] font-bold leading-[24px] text-ink-strong">
                  {title}
                </h3>
                <p className="mt-1 text-[14px] leading-[22px] text-ink-body">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-[16px] text-ink-strong">
          You don’t need a background in science. We aim to make each step clear and
          approachable.
        </p>
        <div className="mt-6">
          <SecondaryCta href={LINKS.kits}>Explore Available Qodes</SecondaryCta>
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- 6. Trust ---------- */

function Trust() {
  const rows = [
    {
      title: "Laboratory testing",
      text: "Genetic analysis is carried out by laboratory services. Where applicable, we work with laboratories whose NABL accreditation covers the relevant testing, and we explain the method, scope and limitations.",
      links: [
        { label: "Laboratory details", href: LINKS.lab },
        { label: "Accreditation scope", href: LINKS.accreditation },
      ],
    },
    {
      title: "Genetic counselling support",
      text: "Our counselling support helps people understand relevant findings and their limitations. Availability and scope are communicated for each service or package.",
      links: [{ label: "Meet the qualified team", href: LINKS.team }],
    },
    {
      title: "Technology with a purpose",
      text: "We are developing QodAI to make relevant biological and lifestyle information easier to understand and use. It simplifies information. It does not replace doctors or make medical decisions for you.",
      links: [{ label: "About QodAI", href: LINKS.qodai }],
    },
    {
      title: "Privacy and responsible data handling",
      text: "Your genetic information is personal. You should know what is collected, why, how it is handled and what choices you have, before you share anything.",
      links: [{ label: "Privacy policy", href: LINKS.privacy }],
    },
    {
      title: "Evidence over exaggeration",
      text: "Genes are only one part of the picture. We explain uncertainty and avoid promising outcomes a genetic test cannot establish.",
      links: [{ label: "Testing limitations", href: LINKS.limits }],
    },
  ];

  return (
    <section className="bg-mist py-16 md:py-24" aria-labelledby="trust-heading">
      <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2
            id="trust-heading"
            className={`${heading} text-[30px] font-extrabold leading-[36px] md:text-[40px] md:leading-[46px]`}
          >
            Behind every report, clarity matters.
          </h2>
          <p className={`${body} mt-5`}>
            A genetic report can raise questions. What does a result mean? What can it
            tell you, and where are its limits? You deserve clear explanations,
            responsible testing and appropriate support.
          </p>
        </div>

        <ul className="list-none divide-y divide-lavender-line border-y border-lavender-line">
          {rows.map((r) => (
            <li key={r.title} className="py-6">
              <h3 className="font-heading text-[19px] font-bold leading-[26px] text-ink-strong">
                {r.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[24px] text-ink-body">{r.text}</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                {r.links.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    {...getNewTabProps(l.href)}
                    className="link text-[14px]"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/* ---------- 7. India ---------- */

function India() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="india-heading">
      <Wrap className="max-w-[860px]">
        <h2
          id="india-heading"
          className={`${heading} text-[30px] font-extrabold leading-[36px] md:text-[40px] md:leading-[46px]`}
        >
          Built for everyday life in India.
        </h2>
        <div className="mt-6 space-y-4">
          <p className={body}>
            You shouldn’t need a science degree, expensive equipment or a complicated
            routine to begin learning about yourself.
          </p>
          <p className={body}>
            We want selected genetic insights to be easier to access and understand, with
            simple instructions, approachable reports and an experience designed around
            everyday needs in India.
          </p>
          <p className={body}>
            Where evidence supports it, we prioritise findings relevant to Indian
            populations and clearly communicate the scope of that evidence.
          </p>
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- 8. Vision ---------- */

function Vision() {
  const stages = [
    {
      status: "Available today",
      text: "Qodes that help you explore selected genetic traits: muscle, caffeine and hair.",
      dot: "bg-teal",
    },
    {
      status: "Early Access",
      text: "QodAI, a biological intelligence companion that helps translate relevant information into practical, understandable guidance.",
      dot: "bg-purple",
    },
    {
      status: "Still being developed",
      text: "A more connected experience that links biological information with lifestyle habits and personal goals.",
      dot: "bg-magenta",
    },
  ];

  return (
    <section className="bg-mist py-16 md:py-24" aria-labelledby="vision-heading">
      <Wrap>
        <h2
          id="vision-heading"
          className={`${heading} max-w-[720px] text-[30px] font-extrabold leading-[36px] md:text-[40px] md:leading-[46px]`}
        >
          A more personal way to understand everyday life.
        </h2>
        <p className={`${body} mt-5 max-w-[640px]`}>
          We will always tell you which services are available today, which are Early
          Access and which are still being developed.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {stages.map((s) => (
            <div key={s.status} className="border-t-2 border-ink-strong/15 pt-5">
              <p className="flex items-center gap-2 font-heading text-[16px] font-bold text-ink-strong">
                <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${s.dot}`} />
                {s.status}
              </p>
              <p className="mt-2 text-[15px] leading-[24px] text-ink-body">{s.text}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- 9. Beliefs ---------- */

function Beliefs() {
  const beliefs = [
    ["Clarity over confusion.", "Information should be understandable, not intimidating."],
    ["Evidence over exaggeration.", "We explain what findings may mean and acknowledge their limitations."],
    ["Personal understanding over one-size-fits-all.", "Biology, lifestyle and environment all matter."],
    ["Privacy and informed choice.", "People deserve clarity about how their information is handled."],
    ["Progress over perfection.", "Understanding yourself is an ongoing journey, not a single result."],
  ];

  return (
    <section className="py-16 md:py-24" aria-labelledby="beliefs-heading">
      <Wrap>
        {/* The one big typographic moment on the page */}
        <h2
          id="beliefs-heading"
          className="font-heading text-[36px] font-extrabold leading-[40px] tracking-[-0.02em] text-ink-strong text-balance md:text-[64px] md:leading-[70px]"
        >
          Your genes are part of your story.{" "}
          <span className="gradient-text">They are not your whole story.</span>
        </h2>

        <ul className="mt-14 list-none divide-y divide-lavender-line border-y border-lavender-line">
          {beliefs.map(([title, text]) => (
            <li
              key={title}
              className="grid gap-1 py-5 md:grid-cols-[1fr_1.2fr] md:gap-10"
            >
              <p className="font-heading text-[18px] font-bold leading-[26px] text-ink-strong">
                {title}
              </p>
              <p className="text-[15px] leading-[24px] text-ink-body">{text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[14px] text-ink-muted">
          These beliefs guide how we build MyBodyQode and the experience we offer.
        </p>
      </Wrap>
    </section>
  );
}

/* ---------- 10. Closing CTA ---------- */

function ClosingCta() {
  return (
    <section className="bg-night text-white" aria-labelledby="closing-heading">
      <div className="gradient-rule" />
      <Wrap className="py-16 md:py-24">
        <h2
          id="closing-heading"
          className="max-w-[720px] font-heading text-[34px] font-extrabold leading-[40px] tracking-[-0.02em] text-white text-balance md:text-[48px] md:leading-[54px]"
        >
          Your body has a story. Start exploring it.
        </h2>
        <p className="mt-5 max-w-[560px] text-[16px] leading-[26px] text-white/80">
          You don’t need to change everything today. Start with a question, explore an
          area that interests you and learn more about what makes you unique.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <PrimaryCta href={LINKS.kits}>Explore Test Kits</PrimaryCta>
          <Link
            href={LINKS.quiz}
            className="btn border-white/40 text-white hover:bg-white/10"
          >
            Find Your Qode
          </Link>
        </div>
        <p className="mt-10 font-tagline text-[18px] font-medium italic text-white/70">
          MyBodyQode. Decode. Optimise. Evolve.
        </p>
      </Wrap>
    </section>
  );
}