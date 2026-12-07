import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { contact, site } from "@/data/content";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";

const linkClass =
  "group flex items-center justify-between gap-6 border-t border-sand-line py-6 transition-colors hover:text-clay-dark";
const arrowClass = "transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

export function Contact() {
  return (
    <section id="contact" className="section-y border-t border-sand-line bg-sand-deep/60">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 className="heading mt-5 text-5xl sm:text-6xl">{contact.title}</h2>
          <p className="mt-8 max-w-md text-ink-soft">{contact.text}</p>
          <p className="mt-4 max-w-md text-sm text-ink-soft">{contact.note}</p>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-1 border-b border-ink/30 pb-1 text-sm hover:border-clay">
            Prefer a form? <ArrowUpRight size={14} aria-hidden />
          </Link>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-6 lg:pt-4">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <span className="flex items-center gap-4">
              <MessageCircle size={22} className="text-clay" aria-hidden />
              <span>
                <span className="block text-xs uppercase tracking-eyebrow text-ink-soft">WhatsApp</span>
                <span className="font-serif text-2xl sm:text-3xl">{site.whatsapp.display}</span>
              </span>
            </span>
            <ArrowUpRight size={20} className={arrowClass} aria-hidden />
          </a>
          <a href={`mailto:${site.email}`} className={`${linkClass} border-b`}>
            <span className="flex items-center gap-4">
              <Mail size={22} className="text-clay" aria-hidden />
              <span>
                <span className="block text-xs uppercase tracking-eyebrow text-ink-soft">Email</span>
                <span className="font-serif text-2xl sm:text-3xl">{site.email}</span>
              </span>
            </span>
            <ArrowUpRight size={20} className={arrowClass} aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
