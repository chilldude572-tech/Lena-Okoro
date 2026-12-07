import { menu } from "@/data/content";

export default function MenuPage() {
  return (
    <main className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs tracking-[0.25em] uppercase text-ember mb-4">The Menu</p>
        <h1 className="font-display text-6xl md:text-7xl mb-16">Seasonal offerings</h1>

        {Object.entries(menu).map(([category, items]) => (
          <div key={category} className="mb-20">
            <h2 className="font-display text-3xl capitalize mb-10 border-b border-ink/10 pb-4">
              {category}
            </h2>
            <div className="space-y-10">
              {items.map((item) => (
                <div key={item.name} className="flex justify-between items-start gap-8">
                  <div>
                    <h3 className="text-xl font-medium mb-1">{item.name}</h3>
                    <p className="text-ink/60 text-sm leading-relaxed max-w-md">{item.desc}</p>
                  </div>
                  <span className="text-ember whitespace-nowrap">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <p className="text-sm text-ink/50 mt-12">
          Menu changes weekly. Please inform us of any dietary requirements when reserving.
        </p>
      </div>
    </main>
  );
}
