import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { about, images } from "@/data/content";
import { CountUp } from "./CountUp";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section className="section-y">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <Photo src={images.writing.src} alt={images.writing.alt} className="aspect-[5/4] rounded-sm" sizes="(min-width: 1024px) 460px, 100vw" />
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 className="heading mt-5 max-w-2xl text-4xl sm:text-5xl">{about.title}</h2>
            <p className="mt-7 max-w-xl text-ink-soft">{about.paragraphs[0]}</p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-1 border-b border-ink/30 pb-1 text-sm hover:border-clay">
              Read my story <ArrowUpRight size={14} aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <dl className="mt-12 grid gap-8 border-t border-sand-line pt-8 sm:grid-cols-3">
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-serif text-4xl"><CountUp value={f.value} /></dt>
                  <dd className="mt-1 text-sm text-ink-soft">{f.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
