import Link from "next/link";

export type TerpopulerItem = {
  href: string;
  title: string;
  meta: string;
};

export default function Sidebar({
  terpopuler,
}: {
  terpopuler: TerpopulerItem[];
}) {
  return (
    <aside className="space-y-8 lg:sticky lg:top-24">
      {/* Terpopuler */}
      <div className="rounded-2xl border border-brand-mint bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="h-6 w-1.5 rounded-full bg-accent" />
          <h3 className="text-lg font-bold text-brand-deeper">Terpopuler</h3>
        </div>
        <ol className="mt-5 space-y-5">
          {terpopuler.map((t, i) => (
            <li key={t.href} className="flex gap-3">
              <span className="text-2xl font-extrabold leading-none text-accent/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <Link
                  href={t.href}
                  className="line-clamp-2 text-sm font-semibold leading-snug text-brand-deeper transition-colors hover:text-brand"
                >
                  {t.title}
                </Link>
                <p className="mt-1 text-xs text-zinc-400">{t.meta}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Space iklan */}
      <div className="rounded-2xl border-2 border-dashed border-brand/30 bg-brand-mist p-6 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">
          Space Iklan
        </p>
        <div className="mt-4 flex h-44 flex-col items-center justify-center rounded-xl bg-white/60 text-xs text-zinc-400">
          <span>300 × 250</span>
          <span className="mt-1">Brosur / Poster</span>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-zinc-500">
          Pasang brosur, poster, atau banner iklan di sini.
        </p>
      </div>
    </aside>
  );
}
