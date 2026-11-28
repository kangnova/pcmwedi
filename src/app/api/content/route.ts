import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import {
  getContent,
  getContentById,
  upsertContent,
  deleteContent,
} from "@/lib/site-data";
import { createMajelisUser, deleteMajelisUser, deleteMediaByMajelis, deleteProgramsByMajelis } from "@/lib/db";
import { isLembagaSlug } from "@/lib/user-categories";

async function requireAdmin() {
  const user = await getUser();
  return user && user.role === "admin" ? user : null;
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export async function GET(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const kind = new URL(req.url).searchParams.get("kind") ?? "";
  return NextResponse.json({ ok: true, data: getContent(kind) });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.kind || !body?.title?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Judul dan jenis wajib diisi." },
      { status: 400 },
    );
  }

  const isNew = !body.id;
  let slug: string | null = body.slug ?? null;
  if (
    (body.kind === "majelis" || body.kind === "prm" || body.kind === "ortom") &&
    isNew
  ) {
    slug = slugify(body.title);
  }

  const row = upsertContent({
    id: body.id ? Number(body.id) : undefined,
    kind: body.kind,
    slug,
    title: body.title.trim(),
    body: body.body ?? "",
    meta: body.meta ?? {},
    sort: Number(body.sort ?? 0),
  });

  // Akun unit (majelis/prm/ortom) otomatis dibuat saat unit baru ditambahkan
  if (
    (body.kind === "majelis" || body.kind === "prm" || body.kind === "ortom") &&
    isNew &&
    slug
  ) {
    const kategori =
      body.kind === "prm"
        ? "prm"
        : body.kind === "ortom"
          ? "ortom"
          : isLembagaSlug(slug)
            ? "lembaga"
            : "majelis";
    createMajelisUser(slug, kategori);
  }

  return NextResponse.json({ ok: true, data: row });
}

export async function DELETE(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: true });

  const row = getContentById(id);
  if (!row) return NextResponse.json({ ok: true });

  deleteContent(id);

  // Hapus akun + media + program saat unit (majelis/prm/ortom) dihapus
  if (
    (row.kind === "majelis" || row.kind === "prm" || row.kind === "ortom") &&
    row.slug
  ) {
    deleteMajelisUser(row.slug);
    deleteMediaByMajelis(row.slug);
    deleteProgramsByMajelis(row.slug);
  }

  return NextResponse.json({ ok: true });
}
