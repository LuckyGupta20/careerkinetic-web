import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import Hero from "@/app/components/sections/Hero";
import FounderStory from "@/app/components/sections/FounderStory";
import SimpleTestKitsV2AndBlogs, {
  SimpleTestKits,
} from "@/app/components/sections/SimpleTestKitsV2AndBlogs";
import WhyMBQ from "@/app/components/sections/WhyMBQ";
import DataPrivacy from "@/app/components/sections/DataPrivacy";
import BBPWKHAS from "@/app/components/sections/BBPWKHAS";
import WhatIsMyBodyQode from "@/app/components/sections/whatismybodyqode";
import ReadyToKnowYourQode from "@/app/components/sections/ReadyToKnowQode";
import QuizAndHowItWorks from "@/app/components/sections/QuizAndHowItWorks";
import BeyondLifestyle from "@/app/components/sections/BeyondLifestyle";
import MBQEcosystem from "@/app/components/sections/MBQEcosystem";
import { getSeo } from "@/lib/seo";

export function generateMetadata() {
  return getSeo("home");
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white" id="main-content">
        <Hero />
        <QuizAndHowItWorks />
        <SimpleTestKits /> 
        <MBQEcosystem />
        <WhyMBQ />
        <BeyondLifestyle />
        <DataPrivacy />
        <SimpleTestKitsV2AndBlogs>
          {/* <BBPWKHAS /> */}
          {/* <WhatIsMyBodyQode /> */}
          <ReadyToKnowYourQode />
           <FounderStory />
        </SimpleTestKitsV2AndBlogs>
      </main>

      <Footer />
    </>
  );
}