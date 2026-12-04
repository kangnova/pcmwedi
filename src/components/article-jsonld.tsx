// Data terstruktur JSON-LD (NewsArticle/Article) untuk halaman detail postingan.
// Membantu Google menampilkan rich result dan memahami konten berita/artikel.
import type { PostRow } from "@/lib/site-data";

const BASE = "https://pcmwedi.web.id";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function absUrl(path: string): string {
  if (!path) return `${BASE}/logo.png`;
  if (path.startsWith("http")) return path;
  return `${BASE}${path.startsWith("/") ? "" : "/"}${path}`;
}

export default function ArticleJsonLd({
  post,
  type,
}: {
  post: PostRow;
  type: "berita" | "artikel" | "khutbah" | "kultum";
}) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": type === "berita" ? "NewsArticle" : "Article",
    headline: post.judul,
    description: post.ringkasan,
    inLanguage: "id-ID",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE}/${type}/${post.slug}`,
    },
    publisher: {
      "@type": "Organization",
      name: "PCM Wedi",
      logo: { "@type": "ImageObject", url: `${BASE}/logo.png` },
    },
    image: absUrl(post.gambar),
  };

  if (ISO_DATE.test(post.tanggal)) {
    data.datePublished = post.tanggal;
    data.dateModified = post.tanggal;
  }
  if (post.penulis) {
    data.author = {
      "@type": "Person",
      name: post.penulis,
      ...(post.penulis_jabatan ? { jobTitle: post.penulis_jabatan } : {}),
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
