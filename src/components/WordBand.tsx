import { marquee } from "@/data/content";
import { Marquee } from "./Marquee";

/** The moving statement band between the hero and the rest of the home page. */
export function WordBand() {
  return (
    <div className="overflow-hidden bg-clay-dark py-7 text-sand sm:py-9" aria-hidden>
      <Marquee speed={36} className="font-serif text-5xl italic sm:text-7xl">
        {marquee.map((w) => (
          <span key={w} className="flex items-center gap-12 whitespace-nowrap">
            {w}
            <span className="h-2.5 w-2.5 rounded-full bg-sand/60" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
