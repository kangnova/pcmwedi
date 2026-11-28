import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/reveal";
import Gallery from "@/components/gallery";
import AyatCarousel from "@/components/ayat-carousel";
import HeroSlideshow from "@/components/hero-slideshow";
import FotoGedung from "@/components/foto-gedung";
import UcapanSection from "@/components/ucapan-section";
import {
  buildAlbums,
  getContent,
  getOrtomList,
  getMajelisList,
  getUnitCategory,
} from "@/lib/site-data";
import { listPengurus } from "@/lib/db";

export const dynamic = "force-dynamic";

/* ─────────────────────────────────────────────────────────
   Data statis (nilai-nilai) yang tidak dikelola lewat admin
   ───────────────────────────────────────────────────────── */

const nilai = [
  { label: "Amar Ma'ruf", desc: "Menyuruh kepada kebajikan", icon: "۞" },
  { label: "Nahi Munkar", desc: "Mencegah dari kemungkaran", icon: "☪" },
  { label: "Ta'awun", desc: "Tolong-menolong dalam kebaikan", icon: "❋" },
  { label: "Tajdid", desc: "Pembaruan pemikiran & amal", icon: "✦" },
];

/* ─────────────────────────────────────────────────────────
   Ikon inline (stroke, gaya lucide)
   ───────────────────────────────────────────────────────── */

function Icon({
  children,
  className = "h-7 w-7",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const iconDakwah = (
  <Icon>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </Icon>
);
const iconPendidikan = (
  <Icon>
    <path d="M22 10 12 5 2 10l10 5 10-5z" />
    <path d="M6 12.5V17c0 1.66 2.69 3 6 3s6-1.34 6-3v-4.5" />
    <path d="M22 10v6" />
  </Icon>
);
const iconKesehatan = (
  <Icon>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z" />
  </Icon>
);
const iconSosial = (
  <Icon>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);
const iconTarget = (
  <Icon className="h-8 w-8">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </Icon>
);
const iconCompass = (
  <Icon className="h-8 w-8">
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </Icon>
);
const iconScale = (
  <Icon className="h-8 w-8">
    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="M7 21h10" />
    <path d="M12 3v18" />
    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
  </Icon>
);
const iconCalendar = (
  <Icon className="h-5 w-5">
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
  </Icon>
);
const iconMail = (
  <Icon className="h-5 w-5">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </Icon>
);
const iconPin = (
  <Icon className="h-5 w-5">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);

const pilarIcons = [iconDakwah, iconPendidikan, iconKesehatan, iconSosial];

function UnitCard({
  unit,
}: {
  unit: { nama: string; ketua: { jabatan: string; nama: string }[] };
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-brand-mint bg-white px-6 py-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-mint text-brand">
        <Icon className="h-6 w-6">
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </Icon>
      </div>
      <div className="min-w-0">
        <span className="block truncate text-sm font-bold text-brand-deeper">
          {unit.nama}
        </span>
        {unit.ketua.length === 0 ? (
          <span className="block text-sm text-zinc-400">Ketua: —</span>
        ) : unit.ketua.length === 1 ? (
          <span className="block truncate text-sm text-zinc-500">
            Ketua: {unit.ketua[0].nama}
          </span>
        ) : (
          <div className="mt-0.5">
            {unit.ketua.map((k) => (
              <span
                key={k.jabatan}
                className="block truncate text-sm text-zinc-500"
              >
                {k.jabatan}: {k.nama}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────── */

function parseMeta(meta: string): Record<string, string> {
  try {
    return JSON.parse(meta || "{}");
  } catch {
    return {};
  }
}

export default function Home() {
  const albums = buildAlbums();

  const ayat = getContent("ayat").map((r) => {
    const m = parseMeta(r.meta);
    return { ref: r.title, arab: m.arab || "", arti: r.body };
  });

  const ortom = getOrtomList();

  const hero = getContent("hero")[0];
  const heroMeta = parseMeta(hero?.meta ?? "{}");
  const heroTitle = hero?.title || "Amar Ma'ruf,";
  const heroAccent = heroMeta.accent || "Nahi Munkar";
  const heroEyebrow = heroMeta.eyebrow || "Pimpinan Cabang Muhammadiyah · Kecamatan Wedi";
  const heroSubtitle = hero?.body || "";
  const btn1 = { label: heroMeta.btn1Label || "Kenali Kami", href: heroMeta.btn1Href || "#tentang" };
  const btn2 = { label: heroMeta.btn2Label || "Lihat Agenda", href: heroMeta.btn2Href || "#agenda" };
  const chips = (heroMeta.chips || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const heroSlides = getContent("heroslide")
    .map((r) => {
      const m = parseMeta(r.meta);
      return { src: m.gambar || "", alt: r.title };
    })
    .filter((s) => s.src);

  const slideOpacity = (() => {
    const op = parseInt(String(heroMeta.slideOpacity ?? ""), 10);
    return Number.isFinite(op) ? Math.min(100, Math.max(0, op)) : 30;
  })();

  const pilar = getContent("pilar").map((r) => ({ title: r.title, desc: r.body }));
  const struktur = getContent("struktur").map((r) => ({ jabatan: r.title, nama: r.body }));

  // Pimpinan inti PCM (Ketua/Sekretaris/Bendahara) dari struktur.
  const pimpinan = struktur.filter((s) =>
    /^(ketua|sekretaris|bendahara)/i.test(s.jabatan.trim()),
  );

  // Ketua tiap majelis/lembaga diambil dari susunan pengurus unit tersebut.
  const ketuaOf = (slug: string) =>
    listPengurus(slug)
      .filter((p) => {
        const j = p.jabatan.toLowerCase();
        return j.startsWith("ketua") && !/wakil|wk/.test(j);
      })
      .map((p) => ({ jabatan: p.jabatan, nama: p.nama }));

  // Majelis & lembaga beserta ketuanya (PRM dan Ortom tidak disertakan).
  const unitCards = (cat: "majelis" | "lembaga") =>
    getMajelisList()
      .filter((m) => getUnitCategory(m.slug) === cat)
      .map((m) => ({ nama: m.nama, ketua: ketuaOf(m.slug) }));

  const majelisCards = unitCards("majelis");
  const lembagaCards = unitCards("lembaga");
  const agenda = getContent("agenda").map((r) => {
    const m = parseMeta(r.meta);
    return { kegiatan: r.title, hari: m.hari || "", waktu: m.waktu || "" };
  });

  const kontak = getContent("kontak")[0];
  const kontakMeta = parseMeta(kontak?.meta ?? "{}");
  const kontakTitle = kontak?.title || "Mari Bersama Menebar Kebaikan";
  const kontakDesc = kontak?.body || "";
  const kontakAlamat = kontakMeta.alamat || "";
  const kontakEmail = kontakMeta.email || "kontak@pcmwedi.web.id";
  const fotoGedung = kontakMeta.fotoGedung || "";

  return (
    <div className="flex flex-col">
      {/* ===== HERO / BERANDA ===== */}
      <section
        id="beranda"
        className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white"
      >
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand/40 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-3xl" />

        <HeroSlideshow items={heroSlides} opacity={slideOpacity} />

        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col items-center justify-center px-6 py-32 text-center">
          <div className="animate-fade-up relative mb-8">
            <div className="absolute inset-0 -m-6 rounded-full bg-accent/30 blur-2xl animate-glow-pulse" />
            <div className="animate-float-slow relative flex h-28 w-28 items-center justify-center rounded-full bg-white p-2 shadow-2xl ring-4 ring-accent/40 md:h-32 md:w-32">
              <Image
                src="/logo.png"
                alt="Logo Muhammadiyah PCM Wedi"
                width={128}
                height={128}
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <p
            className="animate-fade-up text-[11px] font-bold uppercase tracking-[0.3em] text-accent md:text-xs"
            style={{ animationDelay: "80ms" }}
          >
            {heroEyebrow}
          </p>

          <h1
            className="animate-fade-up mt-5 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
            style={{ animationDelay: "160ms" }}
          >
            {heroTitle} <span className="text-accent">{heroAccent}</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-2xl text-base text-white/80 md:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            {heroSubtitle}
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "320ms" }}
          >
            <a
              href={btn1.href}
              className="rounded-full bg-accent px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-accent-600"
            >
              {btn1.label}
            </a>
            <a
              href={btn2.href}
              className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              {btn2.label}
            </a>
          </div>

          <div
            className="animate-fade-up mt-12 flex flex-wrap items-center justify-center gap-2.5"
            style={{ animationDelay: "400ms" }}
          >
            {chips.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/85 backdrop-blur"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== UCAPAN & PENGUMUMAN (Hari Besar, Milad, Tanwir) ===== */}
      <UcapanSection />

      {/* ===== AYAT KUNTAUM KHAIRA UMMAH (CAROUSEL) ===== */}
      <AyatCarousel items={ayat} />

      {/* ===== TENTANG ===== */}
      <section id="tentang" className="relative overflow-hidden bg-cream py-20 md:py-28">
        <div className="absolute inset-0 pattern-stars-green opacity-40" />
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Profil
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
              Tentang PCM Wedi
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-zinc-600">
              Pimpinan Cabang Muhammadiyah (PCM) Wedi adalah bagian dari
              persyarikatan Muhammadiyah yang menaungi ranting-ranting di
              Kecamatan Wedi, Kabupaten Klaten.
            </p>
          </Reveal>

          {fotoGedung ? (
            <Reveal className="mt-10">
              <FotoGedung src={fotoGedung} />
            </Reveal>
          ) : null}

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: iconTarget,
                title: "Visi",
                body: "Terwujudnya masyarakat Islam yang sebenar-benarnya di Kecamatan Wedi melalui dakwah pencerahan yang membumi.",
              },
              {
                icon: iconCompass,
                title: "Misi",
                body: "Menghidupkan amal usaha pendidikan, sosial, dan keagamaan yang bermanfaat bagi umat dan masyarakat sekitar.",
              },
              {
                icon: iconScale,
                title: "Amar Ma'ruf Nahi Munkar",
                body: "Mengajak kepada kebaikan dan mencegah kemungkaran sebagai ruh gerakan dakwah di tengah masyarakat.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-brand-mint bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-mint text-brand">
                    {item.icon}
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-brand-deeper">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="rounded-2xl border border-brand-mint bg-brand-mist p-8 md:p-10">
              <h3 className="text-center text-lg font-bold text-brand-deeper">
                Nilai Dasar Gerakan
              </h3>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {nilai.map((n) => (
                  <div
                    key={n.label}
                    className="flex flex-col items-center rounded-xl bg-white px-4 py-6 text-center shadow-sm"
                  >
                    <span className="text-2xl text-accent">{n.icon}</span>
                    <span className="mt-3 text-sm font-bold text-brand-dark">
                      {n.label}
                    </span>
                    <span className="mt-1 text-xs text-zinc-500">{n.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-12 text-center">
            <Link
              href="/profil"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Lihat Profil Lengkap →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== ORTOM ===== */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Organisasi Otonom
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
              Ortom Muhammadiyah
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
            {ortom.map((o, i) => (
              <Reveal key={o.slug} delay={i * 60}>
                <Link
                  href={`/ortom/${o.slug}`}
                  className="group flex flex-col items-center gap-3 text-center"
                >
                  {o.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={o.logo}
                      alt={o.nama}
                      className="h-20 w-20 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-mint text-lg font-bold text-brand">
                      {o.singkatan}
                    </span>
                  )}
                  <span className="text-sm font-semibold text-brand-deeper transition-colors group-hover:text-brand">
                    {o.nama}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PILAR DAKWAH / AMAL USAHA ===== */}
      <section id="pilar" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Amal Usaha
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
              Pilar Dakwah Kami
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-zinc-600">
              Empat pilar amal usaha yang menjadi tumpuan gerakan Muhammadiyah
              di Kecamatan Wedi.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pilar.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <div className="group h-full rounded-2xl border border-zinc-100 bg-cream p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-brand/20 hover:shadow-xl hover:shadow-brand/10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white transition-colors group-hover:bg-brand-dark">
                    {pilarIcons[i % pilarIcons.length]}
                  </div>
                  <h3 className="mt-5 text-base font-bold text-brand-deeper">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALERI KEGIATAN ===== */}
      <Gallery albums={albums} />

      {/* ===== STRUKTUR ===== */}
      <section id="struktur" className="relative overflow-hidden bg-brand-mist py-20 md:py-28">
        <div className="absolute inset-0 pattern-stars-green opacity-40" />
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Organisasi
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
              Struktur Pengurus
            </h2>
            <p className="mt-5 text-zinc-600">
              Susunan pengurus PCM Wedi periode berjalan.
            </p>
          </Reveal>

          {pimpinan.length > 0 && (
            <div className="mt-14">
              <h3 className="mb-6 flex items-center gap-3 text-lg font-bold text-brand-deeper">
                <span className="h-6 w-1.5 rounded-full bg-accent" />
                Pimpinan
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pimpinan.map((s, i) => (
                  <Reveal key={s.jabatan} delay={i * 60}>
                    <div className="flex items-center gap-4 rounded-2xl border border-brand-mint bg-white px-6 py-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-mint text-brand">
                        <Icon className="h-6 w-6">
                          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </Icon>
                      </div>
                      <div className="min-w-0">
                        <span className="block truncate text-sm font-bold text-brand-deeper">
                          {s.jabatan}
                        </span>
                        <span className="block text-sm text-zinc-400">{s.nama}</span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <div className="mt-14">
            <h3 className="mb-6 flex items-center gap-3 text-lg font-bold text-brand-deeper">
              <span className="h-6 w-1.5 rounded-full bg-accent" />
              Majelis
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {majelisCards.map((u, i) => (
                <Reveal key={u.nama} delay={i * 40}>
                  <UnitCard unit={u} />
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <h3 className="mb-6 flex items-center gap-3 text-lg font-bold text-brand-deeper">
              <span className="h-6 w-1.5 rounded-full bg-accent" />
              Lembaga
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {lembagaCards.map((u, i) => (
                <Reveal key={u.nama} delay={i * 40}>
                  <UnitCard unit={u} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== AGENDA ===== */}
      <section id="agenda" className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Kegiatan
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
              Agenda Kegiatan
            </h2>
          </Reveal>

          <div className="relative mx-auto mt-14 max-w-3xl">
            <div className="absolute bottom-3 left-[19px] top-3 w-px bg-brand/15" />
            <div className="space-y-8">
              {agenda.map((a) => (
                <Reveal key={a.kegiatan}>
                  <div className="relative flex gap-5">
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-brand/20">
                      {iconCalendar}
                    </span>
                    <div className="pt-0.5">
                      <span className="text-xs font-bold uppercase tracking-wide text-accent">
                        {a.hari}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-brand-deeper">
                        {a.kegiatan}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-500">{a.waktu}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== AJAKAN INFAQ ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-60" />
        <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-20">
          <Reveal className="text-center">
            <span className="inline-block rounded-full bg-accent/20 px-4 py-1 text-xs font-bold uppercase tracking-[0.25em] text-accent">
              Infaq / Sedekah Berkemajuan
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">
              Ngurip-urip Sekolah &amp; Madrasah Milik PCM Wedi
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/80">
              Turut memajukan pendidikan Muhammadiyah di Wedi melalui infaq dan
              sedekah. Salurkan lewat LAZISMU atau rekening resmi PCM Wedi —
              satu klik, mudah, dan tercatat.
            </p>
            <div className="mt-8">
              <Link
                href="/infaq"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-accent-600"
              >
                Salurkan Infaq Sekarang →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== KONTAK ===== */}
      <section
        id="kontak"
        className="relative overflow-hidden bg-brand-dark py-20 text-white md:py-28"
      >
        <div className="absolute inset-0 pattern-stars-light opacity-60" />
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
              Kontak
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              {kontakTitle}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-white/75">{kontakDesc}</p>
          </Reveal>

          {fotoGedung ? (
            <Reveal className="mt-10">
              <FotoGedung src={fotoGedung} />
            </Reveal>
          ) : null}

          <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
            <Reveal delay={80}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent">
                  {iconPin}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">Alamat Sekretariat</h3>
                  <p className="mt-1 text-sm text-white/70">{kontakAlamat}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent">
                  {iconMail}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">Email</h3>
                  <a
                    href={`mailto:${kontakEmail}`}
                    className="mt-1 block text-sm text-white/70 transition-colors hover:text-accent"
                  >
                    {kontakEmail}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-10 text-center" delay={200}>
            <a
              href={`mailto:${kontakEmail}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-accent-600"
            >
              {iconMail}
              Email Sekretariat
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
