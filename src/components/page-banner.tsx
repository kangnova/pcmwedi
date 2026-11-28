export default function PageBanner({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white">
      <div className="absolute inset-0 pattern-stars-light opacity-70" />
      <div className="relative mx-auto max-w-6xl px-6 py-20 text-center md:py-24">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-white/80">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
