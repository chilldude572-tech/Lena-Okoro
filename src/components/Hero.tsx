import Link from "next/link";
import { ArrowDown, MessageCircle } from "lucide-react";
import { hero } from "@/data/content";
import { whatsappLink } from "@/lib/whatsapp";
import { HeroVisual } from "./HeroVisual";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="container-page grid items-center gap-16 pb-20 pt-36 sm:pt-44 lg:grid-cols-12 lg:gap-10 lg:pb-28">
      <div className="lg:col-span-7">
        <Reveal>
          <p className="eyebrow">{hero.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="heading mt-6 text-[2.9rem] sm:text-7xl lg:text-[5.5rem]">
            {hero.lead} <em className="font-normal italic text-clay-dark">{hero.emphasis}</em>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-xl text-lg text-ink-soft">{hero.support}</p>
        </Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-sand transition-colors hover:bg-clay-dark"
          >
            <MessageCircle size={18} aria-hidden /> {hero.cta}
          </a>
          <Link href={hero.secondary.href} className="group inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-sm transition-colors hover:border-clay">
            {hero.secondary.label}
            <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" aria-hidden />
          </Link>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="mt-10 flex items-center gap-2.5 text-sm text-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-clay" aria-hidden /> {hero.caption}
          </p>
        </Reveal>
      </div>
      <div className="lg:col-span-5">
        <HeroVisual />
      </div>
    </section>
  );
}
