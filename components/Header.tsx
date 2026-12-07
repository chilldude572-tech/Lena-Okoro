"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/data/content";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/reservations", label: "Reservations" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-parchment/90 backdrop-blur-md border-b border-ink/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl tracking-tight">
          {site.name}
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-sm tracking-wide">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-ember transition-colors">
              {l.label}
            </Link>
          ))}
          <Link
            href="/reservations"
            className="bg-ink text-parchment px-5 py-2.5 text-sm hover:bg-ember transition-colors"
          >
            Reserve
          </Link>
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink/5 bg-parchment">
          <div className="px-6 py-8 flex flex-col gap-6 text-lg">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
