import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";

export function CtaBand({ title = "Ready when you are.", text = "A short conversation is the best way to find out whether we are a good fit." }: { title?: string; text?: string }) {
  return (
    <section className="bg-ink py-24 text-sand sm:py-28">
      <Reveal className="container-page flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <h2 className="heading text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-5 text-sand/70">{text}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-sand px-7 py-4 text-ink transition-colors hover:bg-clay hover:text-sand">
            <MessageCircle size={18} aria-hidden /> Message on WhatsApp
          </a>
          <Link href="/contact" className="border-b border-sand/40 pb-1 text-sm transition-colors hover:border-clay">Or use the contact form</Link>
        </div>
      </Reveal>
    </section>
  );
}
