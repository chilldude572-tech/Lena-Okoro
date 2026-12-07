import { press } from "@/data/content";

export function Press() {
  return (
    <section aria-label={press.label} className="border-y border-sand-line py-10">
      <div className="container-page flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
        <p className="text-xs uppercase tracking-eyebrow text-ink-soft">{press.label}</p>
        <ul className="flex flex-wrap justify-center gap-x-10 gap-y-3 font-serif text-xl italic text-ink/70 sm:text-2xl">
          {press.names.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
