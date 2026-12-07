import { testimonials } from "@/data/content";
import { Reveal } from "./Reveal";

export function Testimonials() {
  const [featured, ...rest] = testimonials.items;

  return (
    <section id="words" className="section-y">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{testimonials.eyebrow}</p>
          <h2 className="heading mt-5 text-4xl sm:text-5xl">{testimonials.title}</h2>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <figure>
              <blockquote className="font-serif text-3xl leading-snug sm:text-4xl">{featured.quote}</blockquote>
              <figcaption className="mt-8 text-sm">
                <span className="font-medium">{featured.name}</span>
                <span className="text-ink-soft">, {featured.role}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="space-y-10 lg:col-span-5">
            {rest.map((t, i) => (
              <Reveal key={t.name} delay={0.1 * (i + 1)}>
                <figure className="border-t border-sand-line pt-6">
                  <blockquote className="font-serif text-xl leading-relaxed">{t.quote}</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-medium">{t.name}</span>
                    <span className="text-ink-soft">, {t.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
