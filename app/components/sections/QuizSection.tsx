import QuizCard from "@/app/components/quiz/QuizCard";

export default function QuizSection() {
  return (
    <section
      id="about"
      className="section max-lg:py-4 scroll-mt-[145px]"
      aria-label="Find your Qode"
    >
      <div className="container flex flex-col items-center">
        <div id="quiz-slot">
          <QuizCard />
        </div>
      </div>
    </section>
  );
}
