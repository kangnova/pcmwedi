// src/lib/post-html.ts
// Konversi kolom posts.isi menjadi HTML siap render.
// isi lama = JSON array of string (placeholder awal); isi baru = HTML mentah (rich text editor).
// Murni fungsi string — aman diimpor dari komponen server MAUPUN client.

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function postBodyHtml(raw: string | null | undefined): string {
  const s = (raw ?? "").trim();
  if (!s || s === "[]") return "";
  if (s.startsWith("[")) {
    try {
      const arr = JSON.parse(s);
      if (Array.isArray(arr)) {
        return arr
          .filter((x): x is string => typeof x === "string" && x.trim().length > 0)
          .map((x) => `<p>${escapeHtml(x)}</p>`)
          .join("");
      }
    } catch {
      // bukan JSON array — anggap sudah HTML
    }
  }
  return s;
}

// ── Khutbah ────────────────────────────────────────
// isi khutbah = JSON array of { judul, isi }. `isi` tiap bagian bisa
// array of string (lama) ATAU HTML (baru dari rich text editor).

export type KhutbahSection = { judul: string; isi: unknown };

export function parseKhutbah(raw: string | null | undefined): KhutbahSection[] {
  try {
    const parsed = JSON.parse(raw || "[]");
    if (Array.isArray(parsed)) {
      return parsed.map((b) => ({
        judul: b && typeof b.judul === "string" ? b.judul : "",
        isi: b ? b.isi : undefined,
      }));
    }
  } catch {
    /* abaikan */
  }
  return [];
}

export function khutbahSectionHtml(isi: unknown): string {
  if (typeof isi === "string") return isi; // sudah HTML
  if (Array.isArray(isi)) {
    return isi
      .filter((x): x is string => typeof x === "string" && x.trim().length > 0)
      .map((x) => `<p>${escapeHtml(x)}</p>`)
      .join("");
  }
  return "";
}
