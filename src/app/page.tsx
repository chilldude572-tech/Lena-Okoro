import { Hero } from "@/components/Hero";
import { Press } from "@/components/Press";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Approach } from "@/components/Approach";
import { JournalPreview } from "@/components/JournalPreview";
import { Testimonials } from "@/components/Testimonials";
import { Newsletter } from "@/components/Newsletter";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Press />
      <About />
      <Services />
      <Approach />
      <JournalPreview />
      <Testimonials />
      <Newsletter />
      <Contact />
    </>
  );
}
