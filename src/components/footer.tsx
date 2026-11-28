import Image from "next/image";
import Link from "next/link";
import VisitorCounter from "@/components/visitor-counter";
import { getVisitorConfig, getVisitorTotal } from "@/lib/db";
import { KULTUM_AKTIF } from "@/lib/kultum-flag";

const halaman = [
  { href: "/profil", label: "Profil" },
  { href: "/berita", label: "Berita" },
  { href: "/artikel", label: "Artikel" },
  { href: "/khutbah", label: "Khutbah" },
  { href: "/kultum", label: "Kultum Ramadhan" },
  { href: "/majelis", label: "Majelis" },
  { href: "/prm", label: "PRM" },
  { href: "/ortom", label: "Ortom" },
  { href: "/galeri", label: "Galeri" },
  { href: "/lautmu", label: "LAUTMU — Layanan Umat" },
  { href: "/infaq", label: "Infaq & Sedekah" },
].filter((l) => KULTUM_AKTIF || l.href !== "/kultum");

const jelajahi = [
  { href: "/#pilar", label: "Pilar Dakwah" },
  { href: "/galeri", label: "Galeri" },
  { href: "/#struktur", label: "Struktur" },
  { href: "/#agenda", label: "Agenda" },
];

export default function Footer() {
  const config = getVisitorConfig();
  const total = getVisitorTotal();

  return (
    <footer className="border-t border-white/10 bg-brand-deeper py-12 text-white/70">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white p-0.5">
                <Image
                  src="/logo.png"
                  alt="Logo PCM Wedi"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="leading-tight">
                <p className="font-bold text-white">PCM Wedi</p>
                <p className="text-xs text-white/60">
                  Pimpinan Cabang Muhammadiyah Kecamatan Wedi
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Gerakan dakwah amar ma&apos;ruf nahi munkar di Kecamatan Wedi,
              Kabupaten Klaten, Jawa Tengah.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-white">Halaman</p>
            <ul className="mt-3 space-y-2 text-sm">
              {halaman.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/60 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-white">Jelajahi</p>
            <ul className="mt-3 space-y-2 text-sm">
              {jelajahi.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/60 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 md:flex-row">
          <p className="text-sm">
            © {new Date().getFullYear()} PCM Wedi — Kabupaten Klaten, Jawa
            Tengah
          </p>
          <VisitorCounter initialTotal={total} show={!!config.tampilkan_public} />
          <p className="text-xs text-accent/80">
            Amar Ma&apos;ruf Nahi Munkar · Kuntum Khaira Ummah
          </p>
        </div>
      </div>
    </footer>
  );
}
