"use client";

import { useId, useState, type ReactNode } from "react";
import {
  quizSteps,
  qodePreviews,
  sharedSummary,
  QUIZ_INTRO,
  PREVIEW_LABEL,
  GENETICS_NOTE,
  SHARED_NEXT_STEP,
  type QodeId,
  type QuizOption,
  type StepId,
} from "./quizSteps";
import { encodeAnswers } from "@/lib/quizShare";

const N = quizSteps.length;
const STEP_INDEX = Object.fromEntries(
  quizSteps.map((s, i) => [s.id, i])
) as Record<StepId, number>;

/* Plain section: heading + content, no per-section arrow. */
function Section({
  title,
  children,
  large = false,
  className = "mt-4",
  collapsible = false,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  large?: boolean;
  className?: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
}) {
  const titleClass = `m-0 font-display font-bold text-ink ${
    large ? "text-[15px] leading-[22px]" : "text-[14px] leading-5"
  }`;

  if (collapsible) {
    return (
      <details
        className={`group border-b border-lavender-line pb-3 ${className}`}
        open={defaultOpen}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
          <h5 className={titleClass}>{title}</h5>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="shrink-0 text-ink transition-transform duration-200 group-open:rotate-180"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <div className="mt-2">{children}</div>
      </details>
    );
  }

  return (
    <div className={className}>
      <h5 className={titleClass}>{title}</h5>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function QodeCardImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${x * 14}deg`);
    e.currentTarget.style.setProperty("--rx", `${-y * 14}deg`);
  };

  const onLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  return (
    <div
      className="qode-card mx-auto mt-5 aspect-square w-full max-w-[400px]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div
        className={`qode-card-inner relative h-full w-full overflow-hidden rounded-[20px] bg-secondary shadow-md ${
          loaded ? "is-loaded" : ""
        }`}
      >
        {!loaded && <div className="qode-skeleton absolute inset-0" />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={1080}
          height={1080}
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
        <span aria-hidden="true" className="qode-shine" />
      </div>
    </div>
  );
}

export default function QuizCard({ className = "" }: { className?: string }) {
  const uid = useId();
  const bodyId = `${uid}-body`;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [editing, setEditing] = useState(false);
  const [tab, setTab] = useState<QodeId>("caffeine");
  const [collapsed, setCollapsed] = useState(false); // the one toggle for the whole card

  const share = async () => {
    const code = encodeAnswers(answers);
    const url = `${window.location.origin}/share?a=${code}&q=${tab}`;
    const text = `Take your test now:\n\n${url}`;

    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    if (isTouch && navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener"
    );
  };

  const isDone = step >= N;

  const current = quizSteps[step];
  const progress = isDone ? 100 : ((step + 1) / N) * 100;
  const stepLabel = isDone ? "Your preview" : `Step ${step + 1} of ${N}`;

  const option = (id: StepId): QuizOption =>
    quizSteps[STEP_INDEX[id]].options[answers[STEP_INDEX[id]]];
  const say = (id: StepId) => option(id).phrase;
  const snapshot = (id: StepId) => option(id).snapshot ?? option(id).phrase;
  const answerText = (id: StepId) => option(id).summary ?? option(id).label;

  const select = (index: number) => {
    setAnswers((prev) => ({ ...prev, [step]: index }));
    if (editing) {
      setEditing(false);
      setStep(N);
    } else if (step === 0) {
      setStep(1);
    }
  };

  const edit = (stepIndex: number) => {
    setEditing(true);
    setStep(stepIndex);
  };

  const restart = () => {
    setAnswers({});
    setEditing(false);
    setStep(0);
    setTab("caffeine");
    setCollapsed(false);
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const total = qodePreviews.length;
    const nextIndex = (i + (e.key === "ArrowRight" ? 1 : -1) + total) % total;
    const nextId = qodePreviews[nextIndex].id;
    setTab(nextId);
    document.getElementById(`${uid}-tab-${nextId}`)?.focus();
  };

  const answerRow = (id: StepId) => (
    <li
      key={id}
      className="flex items-start justify-between gap-3 rounded-[10px] border border-lavender-line bg-white px-3 py-2"
    >
      <span className="min-w-0 break-words">
        <span className="caption block text-ink-muted">
          {quizSteps[STEP_INDEX[id]].answerLabel}
        </span>
        <span className="font-display text-[14px] leading-5 text-ink">
          {answerText(id)}
        </span>
      </span>
      <button
        type="button"
        className="link caption shrink-0"
        onClick={() => edit(STEP_INDEX[id])}
        aria-label={`Edit answer: ${quizSteps[STEP_INDEX[id]].answerLabel}`}
      >
        Edit
      </button>
    </li>
  );

  const preview = qodePreviews.find((p) => p.id === tab)!;

  const cardSrc = `/api/share-image?a=${encodeAnswers(answers)}&q=${tab}`;

  return (
    <div
      className={`quiz-card ${collapsed ? "is-collapsed" : ""} ${className}`}
      role="region"
      aria-label="DNA Quiz"
    >
      <div className="quiz-header">
        <span>Find Your Qode</span>
        <span className="quiz-header-right">
          <span className="step-badge">{stepLabel}</span>
          <button
            type="button"
            className="quiz-toggle"
            aria-expanded={!collapsed}
            aria-controls={bodyId}
            aria-label={collapsed ? "Expand quiz" : "Collapse quiz"}
            onClick={() => setCollapsed((c) => !c)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={`transition-transform duration-200 ${
                collapsed ? "" : "rotate-180"
              }`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </span>
      </div>

      <div
        className="quiz-progress"
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span style={{ width: `${progress}%` }} />
      </div>

      <p className="quiz-step-text">{stepLabel}</p>

      <p className="sr-only" aria-live="polite">
        {isDone ? "Your preview is ready." : ""}
      </p>

      {/* Everything below the header collapses together */}
      <div id={bodyId} hidden={collapsed}>
        {/* ---------- Questions ---------- */}
        {!isDone && current && (
          <>
            {step === 0 && (
              <p className="mb-4 max-w-none font-display text-[14px] leading-5 text-ink">
                {QUIZ_INTRO}
              </p>
            )}

            <h4 className="quiz-question">{current.question}</h4>
            {current.description && (
              <p className="quiz-description">{current.description}</p>
            )}

            <div
              className="quiz-options"
              role="radiogroup"
              aria-label={current.question}
            >
              {current.options.map((opt, i) => (
                <button
                  key={`${step}-${opt.label}`}
                  type="button"
                  role="radio"
                  aria-checked={answers[step] === i}
                  className="quiz-option"
                  onClick={() => select(i)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {editing ? (
              <div className="quiz-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-pill"
                  onClick={() => {
                    setEditing(false);
                    setStep(N);
                  }}
                >
                  Back to preview
                </button>
              </div>
            ) : (
              step > 0 && (
                <div className="quiz-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-pill"
                    onClick={() => setStep(step - 1)}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-pill"
                    disabled={answers[step] === undefined}
                    onClick={() => setStep(step + 1)}
                  >
                    {step === N - 1 ? "See my preview" : "Continue"}
                  </button>
                </div>
              )
            )}
          </>
        )}

        {/* ---------- Preview ---------- */}
        {isDone && (
          <div>
            <div className="flex items-start justify-between gap-3">
              <p className="caption font-semibold text-teal-deep">
                {PREVIEW_LABEL}
              </p>
              <button
                type="button"
                className="link caption shrink-0"
                onClick={restart}
              >
                Retake
              </button>
            </div>

            <div className="mt-4 rounded-[14px] bg-secondary p-4">
              <Section title="Your routine snapshot" large collapsible className="">
                <p className="max-w-none font-plex text-[14px] leading-[22px] text-ink/85">
                  {sharedSummary(say, snapshot)}
                </p>
                <ul className="mt-3 flex list-none flex-col gap-2">
                  {answerRow("diet")}
                  {answerRow("stress")}
                </ul>
                <p className="mt-3 max-w-none font-plex text-[14px] leading-[22px] text-ink/85">
                  {SHARED_NEXT_STEP}
                </p>
              </Section>
            </div>

            <div
              role="tablist"
              aria-label="Qode previews"
              className="mt-5 grid grid-cols-3"
            >
              {qodePreviews.map((p, i) => (
                <button
                  key={p.id}
                  id={`${uid}-tab-${p.id}`}
                  type="button"
                  role="tab"
                  aria-selected={tab === p.id}
                  aria-controls={`${uid}-panel`}
                  tabIndex={tab === p.id ? 0 : -1}
                  onClick={() => setTab(p.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={`border-b-2 pb-2 text-center font-display text-[18px] leading-7 transition-colors ${
                    tab === p.id
                      ? "border-purple font-bold text-ink"
                      : "border-transparent font-bold text-ink"
                  }`}
                >
                  {p.short}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id={`${uid}-panel`}
              aria-labelledby={`${uid}-tab-${tab}`}
              className="mt-4"
            >
              <h4 className="font-display text-[20px] font-bold leading-7 text-ink">
                {preview.name} preview
              </h4>

              <Section title="Your answers">
                <ul className="flex list-none flex-col gap-2">
                  {preview.answerIds.map((id) => answerRow(id))}
                </ul>
              </Section>

              <Section title="What this tells us">
                <p className="max-w-none font-plex text-[14px] leading-[22px] text-ink/85">
                  {preview.tells(say)}
                </p>
              </Section>

              <Section title="A small action you can take" collapsible>
                <p className="max-w-none font-plex text-[14px] leading-[22px] text-ink/85">
                  {preview.action}
                </p>
              </Section>

              <Section title="What the genetic test may add" collapsible>
                <p className="max-w-none font-plex text-[14px] leading-[22px] text-ink/85">
                  {GENETICS_NOTE} {preview.genetics}
                </p>
              </Section>

              <Section title="Choose your kit">
                <ul className="flex list-none flex-col gap-2">
                  {(
                    [
                      ["Lite", preview.lite],
                      ["Pro", preview.pro],
                    ] as const
                  ).map(([label, kit]) => (
                    <li
                      key={label}
                      className="rounded-[10px] border border-lavender-line bg-white px-3 py-2"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-display text-[14px] font-bold leading-5 text-ink">
                          {label} · {kit.markers}
                        </span>
                        <span className="font-display text-[16px] font-bold leading-6 text-ink">
                          {kit.price}
                        </span>
                      </span>
                      <span className="caption block text-ink-muted">
                        {kit.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </Section>

              <p className="mt-4 max-w-none font-plex text-[14px] leading-[22px] text-ink/85">
                {preview.cta}
              </p>

              {/* Qode card */}
              <QodeCardImage
                key={cardSrc}
                src={cardSrc}
                alt={`Your ${preview.name} card`}
              />

              <div className="quiz-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-pill"
                  onClick={share}
                >
                  Share
                </button>
                <a href="#test-kits" className="btn btn-primary btn-pill">
                  Compare your Qode kits →
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
