import TrustMarquee from "./TrustMarquee";
import QuizSection from "./QuizSection";
import HowItWorksAndQodai from "./HowItWorksAndQodai";
import WhatYouGet from "./WhatYouGet";

export default function QuizAndHowItWorks() {
  return (
    <>
      <div className="gradient-surface">
        <TrustMarquee />
        <div id="quiz" className="scroll-mt-[40px] lg:scroll-mt-[100px]">
  <QuizSection />
</div>
        <HowItWorksAndQodai />
      </div>

      <WhatYouGet />
    </>
  );
}