import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { about, images } from "@/data/content";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="section-y border-t border-sand-line">
      <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-sand-deep lg:aspect-[4/5]">
            <Image
              src={images.workspace.src}
              alt={images.workspace.alt}
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-6">
          <Reveal>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 className="heading mt-5 max-w-2xl text-4xl sm:text-5xl">{about.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 max-w-xl space-y-5 text-ink-soft">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <Link href="/about" className="inline-flex items-center gap-1 border-b border-ink/30 pb-1 text-sm hover:border-clay">
              Read my story <ArrowUpRight size={14} aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-14 grid gap-8 border-t border-sand-line pt-8 sm:grid-cols-3">
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-serif text-4xl">{f.value}</dt>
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
