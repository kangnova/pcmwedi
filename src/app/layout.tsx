import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Amiri, Geist_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pcmwedi.web.id"),
  title: {
    default: "PCM Wedi — Pimpinan Cabang Muhammadiyah Kecamatan Wedi",
    template: "%s — PCM Wedi",
  },
  description:
    "Portal resmi Pimpinan Cabang Muhammadiyah (PCM) Kecamatan Wedi, Kabupaten Klaten. Informasi profil, struktur pengurus, agenda, dan kegiatan dakwah amar ma'ruf nahi munkar.",
  openGraph: {
    title: "PCM Wedi — Pimpinan Cabang Muhammadiyah Kecamatan Wedi",
    description:
      "Gerakan dakwah amar ma'ruf nahi munkar di Kecamatan Wedi, Kabupaten Klaten.",
    url: "https://pcmwedi.web.id",
    siteName: "PCM Wedi",
    images: ["/logo.png"],
    locale: "id_ID",
    type: "website",
  },
  verification: {
    google: "A-PImk2tb9EU4V77NnGUqOPuBQFSO3C7LGDUG8A8CI0",
  },
};

// Data terstruktur JSON-LD (Organization + WebSite) untuk seluruh situs.
// Membantu Google memahami identitas lembaga dan brand (knowledge panel).
const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://pcmwedi.web.id/#org",
      name: "Pimpinan Cabang Muhammadiyah Kecamatan Wedi",
      alternateName: "PCM Wedi",
      url: "https://pcmwedi.web.id",
      logo: "https://pcmwedi.web.id/logo.png",
      email: "kontak@pcmwedi.web.id",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Wedi",
        addressRegion: "Jawa Tengah",
        addressCountry: "ID",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://pcmwedi.web.id/#website",
      url: "https://pcmwedi.web.id",
      name: "PCM Wedi",
      inLanguage: "id-ID",
      publisher: { "@id": "https://pcmwedi.web.id/#org" },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${amiri.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
