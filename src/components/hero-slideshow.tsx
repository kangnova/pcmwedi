"use client";

import { useEffect, useState } from "react";

export type HeroSlide = { src: string; alt: string };

export default function HeroSlideshow({
  items,
  opacity = 30,
}: {
  items: HeroSlide[];
  opacity?: number;
}) {
  const [idx, setIdx] = useState(0);
  const count = items.length;

  useEffect(() => {
    if (count <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % count), 4000);
    return () => clearInterval(t);
  }, [count]);

  if (count === 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0">
      {items.map((it, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={it.src}
          alt=""
          style={{ opacity: i === idx ? opacity / 100 : 0 }}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out"
        />
      ))}

      {count > 1 && (
        <div className="pointer-events-auto absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === idx ? "w-5 bg-accent" : "w-1.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
