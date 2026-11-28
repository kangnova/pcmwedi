import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Reveal from "@/components/reveal";
import { getContent } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Profil",
  description:
    "Profil, sejarah berdiri, identitas organisasi, visi misi, dan dokumen resmi Pimpinan Cabang Muhammadiyah Kecamatan Wedi, Kabupaten Klaten.",
};

function parseMeta(meta: string): Record<string, string> {
  try {
    return JSON.parse(meta || "{}");
  } catch {
    return {};
  }
}

function fileTersedia(file: string) {
  if (!file) return false;
  // File baru dilayani lewat /api/uploads/dokumen/... (data/uploads)
  if (file.startsWith("/api/uploads/")) {
    const rel = file.replace(/^\/api\/uploads\//, "");
    return fs.existsSync(path.join(process.cwd(), "data", "uploads", rel));
  }
  // Path lama: /dokumen/... (public)
  return fs.existsSync(
    path.join(process.cwd(), "public", file.replace(/^\//, "")),
  );
}

function FileIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export default function ProfilPage() {
  const sejarah = getContent("sejarah").map((r) => {
    const m = parseMeta(r.meta);
    return { tahun: m.tahun || "", judul: r.title, isi: r.body };
  });
  const identitas = getContent("identitas").map((r) => ({
    label: r.title,
    value: r.body,
  }));
  const visiMisi = getContent("visimisi").map((r) => ({
    judul: r.title,
    isi: r.body,
  }));

  const dokumenRows = getContent("dokumen").map((r) => {
    const m = parseMeta(r.meta);
    return { nama: r.title, kategori: m.kategori || "Lainnya", file: m.file || "" };
  });
  const kategoriDokumen: { kategori: string; files: { nama: string; file: string }[] }[] = [];
  for (const d of dokumenRows) {
    const g = kategoriDokumen.find((k) => k.kategori === d.kategori);
    if (g) g.files.push({ nama: d.nama, file: d.file });
    else kategoriDokumen.push({ kategori: d.kategori, files: [{ nama: d.nama, file: d.file }] });
  }

  return (
    <>
      {/* ===== BANNER ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
            Profil
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            Tentang PCM Wedi
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-white/80">
            Mengenal lebih dekat sejarah, identitas, dan arah gerakan Pimpinan
            Cabang Muhammadiyah Kecamatan Wedi, Kabupaten Klaten.
          </p>
        </div>
      </section>

      {/* ===== SEJARAH ===== */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Profil
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
              Mengenal PCM Wedi
            </h2>
          </Reveal>

          <div className="relative mt-14">
            <div className="absolute bottom-2 left-[12px] top-2 w-px bg-brand/15" />
            <div className="space-y-10">
              {sejarah.map((s) => (
                <Reveal key={s.judul}>
                  <div className="relative flex gap-6">
                    <span className="relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent ring-4 ring-cream">
                      <span className="h-2 w-2 rounded-full bg-white" />
                    </span>
                    <div>
                      <span className="text-sm font-extrabold text-accent">
                        {s.tahun}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-brand-deeper">
                        {s.judul}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {s.isi}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== IDENTITAS ===== */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Identitas
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
              Identitas Organisasi
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {identitas.map((d, i) => (
              <Reveal key={d.label} delay={(i % 3) * 80}>
                <div className="h-full rounded-2xl border border-brand-mint bg-cream p-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    {d.label}
                  </span>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-brand-deeper">
                    {d.value}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VISI MISI ===== */}
      <section className="relative overflow-hidden bg-brand-mist py-20 md:py-28">
        <div className="absolute inset-0 pattern-stars-green opacity-40" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Arah Gerakan
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
              Visi & Misi
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {visiMisi.map((v, i) => (
              <Reveal key={v.judul} delay={i * 100}>
                <div className="h-full rounded-2xl border border-brand-mint bg-white p-8 shadow-sm">
                  <span className="inline-block rounded-full bg-brand-mint px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
                    {v.judul}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                    {v.isi}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DOKUMEN & UNDUHAN ===== */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Dokumen
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
              Dokumen & Unduhan
            </h2>
            <p className="mt-5 text-zinc-600">
              Dokumen resmi PCM Wedi dapat diunduh langsung dalam format PDF.
            </p>
          </Reveal>

          <div className="mt-12 space-y-10">
            {kategoriDokumen.map((k) => (
              <Reveal key={k.kategori}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand">
                  {k.kategori}
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {k.files.map((f) => {
                    const ada = fileTersedia(f.file);
                    return (
                      <div
                        key={f.nama}
                        className="flex items-center gap-4 rounded-2xl border border-brand-mint bg-white p-4"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-mint text-brand">
                          <FileIcon />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-brand-deeper">
                            {f.nama}
                          </p>
                          <p className="text-xs text-zinc-400">
                            {ada ? "Dokumen PDF" : "Segera diunggah"}
                          </p>
                        </div>
                        {ada ? (
                          <a
                            href={f.file}
                            download
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-dark"
                          >
                            <DownloadIcon />
                            Unduh
                          </a>
                        ) : (
                          <span className="shrink-0 rounded-full bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-400">
                            —
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
