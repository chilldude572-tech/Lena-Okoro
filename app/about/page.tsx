export default function AboutPage() {
  return (
    <main className="pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-xs tracking-[0.25em] uppercase text-ember mb-4">About</p>
        <h1 className="font-display text-6xl md:text-7xl leading-tight mb-16 max-w-3xl">
          Built around the fire
        </h1>

        <div className="grid md:grid-cols-2 gap-16 items-start mb-20">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80"
            alt="Kitchen"
            className="w-full h-[500px] object-cover"
          />
          <div className="space-y-6 text-lg leading-relaxed text-ink/75">
            <p>
              Ember & Oak opened in 2024 with a simple premise: cook over wood, change with the seasons, and keep the room focused on the table.
            </p>
            <p>
              The kitchen is led by a small team that has worked in both European and West African kitchens. Techniques are borrowed freely. Ingredients are chosen for flavour and provenance rather than trend.
            </p>
            <p>
              We seat fewer than sixty guests. Service is unhurried. The goal is a meal that feels complete rather than impressive.
            </p>
          </div>
        </div>

        <div className="border-t border-ink/10 pt-16">
          <h2 className="font-display text-4xl mb-8">Hours</h2>
          <div className="grid md:grid-cols-2 gap-8 text-lg">
            <div>
              <p className="text-ember text-sm tracking-wide mb-2">Lunch</p>
              <p>Tuesday – Sunday · 12:00 – 15:00</p>
            </div>
            <div>
              <p className="text-ember text-sm tracking-wide mb-2">Dinner</p>
              <p>Tuesday – Sunday · 18:00 – 22:30</p>
            </div>
          </div>
          <p className="mt-8 text-ink/60">Closed Mondays</p>
        </div>
      </div>
    </main>
  );
}
