import { experiences } from "@/data/content";

export default function ExperiencePage() {
  return (
    <main className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs tracking-[0.25em] uppercase text-ember mb-4">Experience</p>
        <h1 className="font-display text-6xl md:text-7xl mb-20 max-w-3xl">How we cook and serve</h1>

        <div className="space-y-24">
          {experiences.map((exp, i) => (
            <div key={exp.title} className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <h2 className="font-display text-4xl mb-6">{exp.title}</h2>
                <p className="text-lg leading-relaxed text-ink/75">{exp.text}</p>
              </div>
              <img
                src={
                  i === 0
                    ? "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80"
                    : i === 1
                    ? "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
                    : "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
                }
                alt={exp.title}
                className="w-full h-[400px] object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
