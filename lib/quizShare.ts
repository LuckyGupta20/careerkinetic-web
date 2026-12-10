import {
  quizSteps,
  qodePreviews,
  type QodeId,
} from "@/app/components/quiz/quizSteps";

export function encodeAnswers(answers: Record<number, number>) {
  return quizSteps.map((_, i) => answers[i] ?? "x").join("");
}

export function getShareData(code?: string, qode?: string) {
  if (!code || code.length !== quizSteps.length) return null;

  const picked: Record<number, number> = {};
  for (let i = 0; i < quizSteps.length; i++) {
    const n = Number(code[i]);
    if (!Number.isInteger(n) || n < 0 || n >= quizSteps[i].options.length) {
      return null;
    }
    picked[i] = n;
  }

  const preview =
    qodePreviews.find((p) => p.id === (qode as QodeId)) ?? qodePreviews[0];

  const value = (id: string) => {
    const i = quizSteps.findIndex((s) => s.id === id);
    const o = quizSteps[i].options[picked[i]];
    return o.summary ?? o.label;
  };
  const row = (id: string) => ({
    label: quizSteps.find((s) => s.id === id)!.answerLabel,
    value: value(id),
  });

  return {
    preview,
    rows: [row("diet"), row("stress"), ...preview.answerIds.map(row)],
  };
}