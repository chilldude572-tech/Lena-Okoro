import Link from "next/link";
import { site } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-ink text-parchment py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div>
          <div className="font-display text-2xl mb-4">{site.name}</div>
          <p className="text-parchment/60 text-sm leading-relaxed">{site.tagline}</p>
        </div>
        <div>
          <p className="text-xs tracking-widest uppercase text-copper mb-4">Visit</p>
          <p className="text-sm leading-relaxed">{site.address}</p>
          <p className="text-sm mt-2 text-parchment/70">{site.hours.dinner}</p>
        </div>
        <div>
          <p className="text-xs tracking-widest uppercase text-copper mb-4">Contact</p>
          <p className="text-sm">{site.phone}</p>
          <p className="text-sm mt-1">{site.email}</p>
        </div>
        <div>
          <p className="text-xs tracking-widest uppercase text-copper mb-4">Explore</p>
          <div className="flex flex-col gap-2 text-sm">
            <Link href="/menu" className="hover:text-copper">Menu</Link>
            <Link href="/about" className="hover:text-copper">About</Link>
            <Link href="/experience" className="hover:text-copper">Experience</Link>
            <Link href="/reservations" className="hover:text-copper">Reservations</Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-parchment/10 text-xs text-parchment/40">
        © {new Date().getFullYear()} Ember & Oak
      </div>
    </footer>
  );
}
