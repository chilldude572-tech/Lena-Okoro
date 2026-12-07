import { ArrowUpRight, Check, Clock } from "lucide-react";
import { services } from "@/data/content";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";

export function Services() {
  return (
    <section id="work" className="section-y border-t border-sand-line bg-sand-deep/60">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{services.eyebrow}</p>
          <h2 className="heading mt-5 text-4xl sm:text-5xl">{services.title}</h2>
          <p className="mt-6 text-ink-soft">{services.intro}</p>
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-14 lg:grid-cols-3">
          {services.items.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <article className="flex h-full flex-col border-t border-ink pt-6">
                <span className="font-serif text-sm text-clay-dark">0{i + 1}</span>
                <h3 className="heading mt-3 text-3xl">{s.title}</h3>
                <p className="mt-3 inline-flex items-center gap-2 text-sm text-ink-soft">
                  <Clock size={14} aria-hidden /> {s.duration}
                </p>
                <p className="mt-6 text-ink-soft">{s.description}</p>
                <ul className="mt-6 space-y-3 text-sm">
                  {s.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check size={16} className="mt-0.5 shrink-0 text-clay" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-end justify-between pt-10">
                  <p className="font-serif text-3xl">
                    <span className="mr-1.5 font-sans text-xs uppercase tracking-eyebrow text-ink-soft">from</span>
                    {s.price}
                  </p>
                  <a
                    href={whatsappLink(s.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border-b border-ink/30 pb-1 text-sm transition-colors hover:border-clay"
                  >
                    Enquire <ArrowUpRight size={14} aria-hidden />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
