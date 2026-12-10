import QuizCard from "@/app/components/quiz/QuizCard";

const points = ["No spam", "Free to take", "2 minutes"];

export default function ReadyToKnowYourQode() {
  return (
    <section
      id="ready-to-know-your-qode"
      className="bg-mist py-12 md:py-[102px] lg:bg-white"
      aria-labelledby="ready-heading"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5">
        <div className="ready-row">
          {/* Left: heading + checklist */}
          <div className="ready-copy">
            <h2 id="ready-heading">
              Ready to know your <span className="text-purple">Qode?</span>
            </h2>

            <ul>
              {points.map((point) => (
                <li key={point}>
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3 8.5l3.5 3.5L13 4.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: the quiz card */}
          <div className="ready-card">
            <QuizCard />
          </div>
        </div>
      </div>
    </section>
  );
}