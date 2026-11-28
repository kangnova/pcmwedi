"use client";

import { useEffect, useState } from "react";

export type AyatItem = {
  ref: string;
  arab: string;
  arti: string;
};

export default function AyatCarousel({ items }: { items: AyatItem[] }) {
  const [idx, setIdx] = useState(0);
  const count = items.length;

  useEffect(() => {
    if (count <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % count), 6000);
    return () => clearInterval(t);
  }, [count]);

  if (count === 0) return null;

  const a = items[idx];

  return (
    <section className="relative overflow-hidden bg-brand-deeper py-20 text-white md:py-24">
      <div className="absolute inset-0 pattern-stars-gold opacity-60" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div key={idx} className="animate-photo-in">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
            {a.ref}
          </span>
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic mt-8 text-3xl leading-[2] text-accent-soft sm:text-4xl md:text-[2.75rem] md:leading-[1.9]"
          >
            {a.arab}
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-base italic leading-relaxed text-white/80 md:text-lg">
            &ldquo;{a.arti}&rdquo;
          </p>
        </div>

        {count > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Ayat ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === idx ? "w-6 bg-accent" : "w-2 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
