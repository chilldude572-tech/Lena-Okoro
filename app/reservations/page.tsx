"use client";

import { useState } from "react";
import { site } from "@/data/content";

export default function ReservationsPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-xs tracking-[0.25em] uppercase text-ember mb-4">Reservations</p>
        <h1 className="font-display text-6xl md:text-7xl mb-8">Join us</h1>
        <p className="text-lg text-ink/70 mb-12">
          We accept a limited number of reservations each evening. For parties larger than six, or for the Oak Room, please note it in your message.
        </p>

        {sent ? (
          <div className="bg-ink text-parchment p-10">
            <p className="font-display text-3xl mb-4">Request received</p>
            <p>We will confirm by WhatsApp or email within a few hours.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <input required placeholder="Name" className="bg-transparent border-b border-ink/20 py-4 outline-none focus:border-ember" />
              <input required type="email" placeholder="Email" className="bg-transparent border-b border-ink/20 py-4 outline-none focus:border-ember" />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <input required type="date" className="bg-transparent border-b border-ink/20 py-4 outline-none focus:border-ember" />
              <input required type="number" min="1" max="12" placeholder="Guests" className="bg-transparent border-b border-ink/20 py-4 outline-none focus:border-ember" />
            </div>
            <textarea placeholder="Notes (optional)" rows={4} className="w-full bg-transparent border-b border-ink/20 py-4 outline-none focus:border-ember resize-none" />
            <button type="submit" className="bg-ink text-parchment px-10 py-4 text-sm tracking-wide hover:bg-ember transition-colors">
              Request Reservation
            </button>
          </form>
        )}

        <div className="mt-16 pt-12 border-t border-ink/10 text-sm text-ink/60 space-y-2">
          <p>{site.address}</p>
          <p>{site.phone}</p>
          <p>Or message us directly on WhatsApp</p>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            className="inline-block mt-4 text-ember underline"
          >
            Open WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
