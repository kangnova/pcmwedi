import { NextResponse } from "next/server";
import sanitizeHtml from "sanitize-html";
import { getUser } from "@/lib/auth";
import { getPosts, getPostBySlug, upsertPost, deletePost, getUnitName } from "@/lib/site-data";
import { coverMode } from "@/lib/cover";
import { writeAutoCover } from "@/lib/cover-svg";

async function requireAdmin() {
  const user = await getUser();
  return user && user.role === "admin" ? user : null;
}

const ALLOWED_TAGS = [
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "strike",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "ul",
  "ol",
  "li",
  "blockquote",
  "pre",
  "code",
  "hr",
  "a",
  "span",
];

export async function GET(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const type = new URL(req.url).searchParams.get("type") ?? undefined;
  return NextResponse.json({ ok: true, data: getPosts(type) });
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.type || !body?.judul?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Judul dan jenis wajib diisi." },
      { status: 400 },
    );
  }
  const type = String(body.type);
  if (!["berita", "artikel", "khutbah", "kultum"].includes(type)) {
    return NextResponse.json(
      { ok: false, error: "Jenis postingan tidak valid." },
      { status: 400 },
    );
  }

  // isi bisa HTML (berita/artikel) atau array of {judul, isi: HTML} (khutbah).
  // Sanitasi semua HTML sebelum disimpan.
  const sanitize = (html: string) =>
    sanitizeHtml(html, {
      allowedTags: ALLOWED_TAGS,
      allowedAttributes: { a: ["href", "target", "rel"] },
      allowedSchemes: ["http", "https", "mailto"],
    });

  let isi: unknown = body.isi ?? [];
  if (typeof isi === "string") {
    isi = sanitize(isi);
  } else if (Array.isArray(isi)) {
    isi = isi.map((b) => {
      if (b && typeof b === "object" && typeof (b as { isi?: unknown }).isi === "string") {
        return { ...(b as Record<string, unknown>), isi: sanitize((b as { isi: string }).isi) };
      }
      return b;
    });
  }

  // Ringkasan otomatis dari awal isi jika kosong (biar kartu tidak kosong)
  let ringkasan = (body.ringkasan ?? "").trim();
  if (!ringkasan && typeof isi === "string") {
    const plain = isi
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    ringkasan = plain.slice(0, 180);
  }

  const baseSlug =
    body.slug?.trim() ||
    body.judul
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  // Hindari slug duplikat dalam jenis yang sama (kecuali saat mengedit dirinya sendiri).
  let slug = baseSlug;
  if (!body.slug?.trim()) {
    let n = 1;
    const editingId = body.id ? Number(body.id) : undefined;
    while (getPostBySlug(type, slug) && getPostBySlug(type, slug)!.id !== editingId) {
      n += 1;
      slug = `${baseSlug}-${n}`;
    }
  }

  // Cover otomatis: kalau tidak ada gambar atau cuma SVG potret (dokumen),
  // buat banner hijau dari judul supaya seragam dengan artikel lain.
  let gambar = (body.gambar ?? "").trim();
  if (coverMode(gambar) === "contain") {
    gambar = writeAutoCover((body.judul ?? "").trim() || "PCM Wedi");
  }

  // Kiriman dari akun unit (majelis/lembaga/prm/ortom) masuk antrian review.
  // Postingan yang dibuat admin langsung disetujui.
  const isUnit = user.role !== "admin";

  const row = upsertPost({
    id: body.id ? Number(body.id) : undefined,
    type,
    slug,
    judul: body.judul.trim(),
    tanggal: body.tanggal ?? "",
    kategori: body.kategori ?? "",
    penulis: body.penulis ?? null,
    penulis_jabatan:
      body.penulis_jabatan !== undefined
        ? String(body.penulis_jabatan).trim() || null
        : undefined,
    gambar,
    ringkasan,
    isi,
    populer: Number(body.populer ?? 0),
    sort: Number(body.sort ?? 0),
    file: typeof body.file === "string" && body.file.trim() ? body.file : null,
    ...(isUnit
      ? {
          status: "pending",
          unit_slug: user.majelis_slug ?? null,
          pengirim: getUnitName(user.majelis_slug),
        }
      : {}),
    publish_at: typeof body.publish_at === "string" ? body.publish_at.trim() : "",
  });
  return NextResponse.json({ ok: true, data: row });
}

export async function DELETE(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (id) deletePost(id);
  return NextResponse.json({ ok: true });
}
