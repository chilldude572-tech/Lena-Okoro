import { Hero } from "@/components/Hero";
import { WordBand } from "@/components/WordBand";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { JournalPreview } from "@/components/JournalPreview";
import { CtaBand } from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <WordBand />
      <About />
      <Services />
      <TestimonialSlider />
      <JournalPreview />
      <CtaBand tone="clay" title="Let us find your clear point of view." />
    </>
  );
}
