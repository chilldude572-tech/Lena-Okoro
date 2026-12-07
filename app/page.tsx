"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { site } from "@/data/content";

export default function Home() {
  return (
    <main>
      <section className="relative min-h-screen flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-7xl mx-auto px-6 pb-24 pt-40 w-full"
        >
          <p className="text-copper text-xs tracking-[0.3em] uppercase mb-6">Victoria Island</p>
          <h1 className="font-display text-7xl md:text-9xl leading-[0.85] text-parchment">
            Ember<br />& Oak
          </h1>
          <p className="mt-8 text-parchment/80 text-lg max-w-md">{site.tagline}</p>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/menu" className="bg-ember text-parchment px-8 py-4 text-sm tracking-wide hover:bg-copper transition-colors">
              The Menu
            </Link>
            <Link href="/reservations" className="border border-parchment/40 text-parchment px-8 py-4 text-sm tracking-wide hover:bg-parchment/10 transition-colors">
              Reserve
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="py-28 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-ember mb-4">The Room</p>
            <h2 className="font-display text-5xl md:text-6xl leading-tight mb-8">
              A quieter kind of dining
            </h2>
            <p className="text-lg leading-relaxed text-ink/70">
              Ember & Oak is built around an open wood fire. The menu follows the seasons. The room is designed for conversation rather than spectacle.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
            alt="Dining room"
            className="w-full h-[480px] object-cover"
          />
        </div>
      </section>

      <section className="bg-ink text-parchment py-28 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs tracking-[0.25em] uppercase text-copper mb-6">Tonight</p>
          <h2 className="font-display text-5xl md:text-6xl mb-8">Limited tables remain</h2>
          <Link href="/reservations" className="inline-block border border-parchment/30 px-10 py-4 text-sm tracking-wide hover:bg-parchment hover:text-ink transition-colors">
            Make a Reservation
          </Link>
        </div>
      </section>
    </main>
  );
}
