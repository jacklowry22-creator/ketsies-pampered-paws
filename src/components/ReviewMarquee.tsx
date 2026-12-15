const reviews = [
  { text: "No matter what was going on, I always felt like my dog was safe, loved, and in the best hands.", name: "Nicole Duffy", loc: "Cafe Diem Owner, Local Resident" },
  { text: "Her place is spotless, not to mention walking in from the outside is a sanctuary!", name: "Janet O'Shea" },
  { text: "She was incredibly helpful and most importantly my dog trusted her and remained calm through the process.", name: "Meaghan McKenna", loc: "Bulldog mom" },
  { text: "Phenomenal place and will be returning ♥", name: "Drea M.", loc: "Puppy parent" },
  { text: "Zucc is always relaxed with her, which says everything.", name: "Mary Russo", loc: "Pearl River" },
  { text: "The grooming space is always clean and organized, and Colette works efficiently without ever compromising the quality.", name: "Jennifer Dalceredo", loc: "Pearl River" },
];

function Card({ text, name, loc }: { text: string; name: string; loc?: string }) {
  return (
    <div className="shrink-0 w-[340px] md:w-[420px] bg-charcoal/60 backdrop-blur-sm border border-gold/20 rounded-2xl p-6 mx-3">
      <div className="flex gap-1 text-gold mb-3">
        {"★★★★★".split("").map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
      <p className="text-cream/90 text-base leading-relaxed font-serif italic">"{text}"</p>
      <p className="mt-4 text-gold text-xs uppercase tracking-widest">
        — {name}{loc ? `, ${loc}` : ""}
      </p>
    </div>
  );
}

export function ReviewMarquee() {
  const doubled = [...reviews, ...reviews];
  return (
    <section className="bg-charcoal py-10 overflow-hidden border-y border-gold/20">
      <div className="max-w-7xl mx-auto px-6 mb-6 flex items-center justify-between">
        <p className="text-gold uppercase tracking-[0.3em] text-xs">★★★★★ Google Reviews</p>
        <p className="text-cream/50 text-xs uppercase tracking-widest hidden md:block">Loved by Pearl River pups</p>
      </div>
      <div className="relative">
        <div className="flex animate-marquee w-max">
          {doubled.map((r, i) => (
            <Card key={i} {...r} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-charcoal to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-charcoal to-transparent" />
      </div>
    </section>
  );
}
