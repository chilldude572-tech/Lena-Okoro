import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, lead, crumbs = [], children }: PageHeroProps) {
  return (
    <section className="border-b border-sand-line pb-16 pt-36 sm:pt-44 lg:pb-24">
      <div className="container-page">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-sm text-ink-soft">
            <Link href="/" className="hover:text-ink">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex gap-2">
                <span aria-hidden>/</span>
                {c.href ? <Link href={c.href} className="hover:text-ink">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
              </span>
            ))}
          </nav>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="heading mt-5 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
          {lead && <p className="mt-8 max-w-2xl text-lg text-ink-soft">{lead}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
