"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { nav, site } from "@/data/content";
import { whatsappLink } from "@/lib/whatsapp";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-sand-line bg-sand/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-medium tracking-tight" aria-label={`${site.name}, home`}>
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`inline-flex items-center gap-1 py-2 text-sm transition-colors hover:text-ink ${
                  isActive(item.href) ? "text-ink" : "text-ink-soft"
                }`}
              >
                {item.label}
                {"children" in item && <ChevronDown size={14} aria-hidden className="transition-transform group-hover:rotate-180" />}
              </Link>
              {"children" in item && (
                <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="border border-sand-line bg-sand p-2 shadow-[0_20px_40px_-24px_rgba(31,28,25,0.35)]">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block px-4 py-3 transition-colors hover:bg-sand-deep">
                          <span className="block font-serif text-lg leading-snug">{c.label}</span>
                          <span className="mt-0.5 block text-xs text-ink-soft">{c.sub}</span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href={item.href} className="block border-t border-sand-line px-4 py-3 text-sm text-clay-dark hover:bg-sand-deep">
                        View all {item.label.toLowerCase()}
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-sand transition-colors hover:bg-clay-dark"
          >
            <MessageCircle size={16} aria-hidden /> WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="container-page max-h-[calc(100dvh-5rem)] overflow-y-auto pb-8 lg:hidden">
          {nav.map((item) => (
            <div key={item.href} className="border-t border-sand-line py-4">
              <Link href={item.href} className="font-serif text-2xl">
                {item.label}
              </Link>
              {"children" in item && (
                <ul className="mt-3 space-y-2.5 pl-4">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} className="text-sm text-ink-soft">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sand"
          >
            <MessageCircle size={18} aria-hidden /> Message on WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
