import type { MetadataRoute } from "next";
import {
  getMajelisList,
  getPrmList,
  getOrtomList,
  getPosts,
} from "@/lib/site-data";
import { KULTUM_AKTIF } from "@/lib/kultum-flag";

export const dynamic = "force-dynamic";

const BASE = "https://pcmwedi.web.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/profil`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/berita`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/artikel`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/khutbah`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...(KULTUM_AKTIF
      ? [{ url: `${BASE}/kultum`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 }]
      : []),
    { url: `${BASE}/majelis`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/prm`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/ortom`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/galeri`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE}/infaq`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE}/lautmu`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
  ];

  const units: MetadataRoute.Sitemap = [
    ...getMajelisList()
      .filter((m) => m.slug)
      .map((m) => ({
        url: `${BASE}/majelis/${m.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ...getPrmList()
      .filter((p) => p.slug)
      .map((p) => ({
        url: `${BASE}/prm/${p.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ...getOrtomList()
      .filter((o) => o.slug)
      .map((o) => ({
        url: `${BASE}/ortom/${o.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
  ];

  const postTypes: ("berita" | "artikel" | "khutbah" | "kultum")[] = [
    "berita",
    "artikel",
    "khutbah",
  ];
  if (KULTUM_AKTIF) postTypes.push("kultum");
  const posts: MetadataRoute.Sitemap = postTypes.flatMap(
    (type) =>
      getPosts(type, "approved")
        .filter((p) => p.slug)
        .map((p) => ({
          url: `${BASE}/${type}/${p.slug}`,
          lastModified: now,
          changeFrequency: "monthly" as const,
          priority: 0.5,
        })),
  );

  return [...staticPages, ...units, ...posts];
}
