import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { getUser } from "@/lib/auth";
import { uploadsDir } from "@/lib/db";

const ALLOWED = [
  ".pdf",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".ppt",
  ".pptx",
  ".odt",
  ".ods",
];
const MAX_SIZE = 50 * 1024 * 1024; // 50MB

function sanitize(name: string): string {
  const base = path.basename(name).replace(/[^a-zA-Z0-9._-]/g, "-");
  return base || "file";
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "File tidak ditemukan." },
      { status: 400 },
    );
  }
  if (file.size === 0) {
    return NextResponse.json({ ok: false, error: "File kosong." }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { ok: false, error: "Ukuran file maksimal 50MB." },
      { status: 400 },
    );
  }
  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED.includes(ext)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Format tidak didukung. Gunakan PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, ODT, atau ODS.",
      },
      { status: 400 },
    );
  }

  const dir = path.join(uploadsDir, "dokumen");
  fs.mkdirSync(dir, { recursive: true });

  let name = sanitize(file.name);
  if (fs.existsSync(path.join(dir, name))) {
    name = `${Date.now()}-${name}`;
  }

  const buf = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(path.join(dir, name), buf);

  // Dilayani lewat /api/uploads/dokumen/... (dinamis, langsung tersedia)
  return NextResponse.json({ ok: true, path: `/api/uploads/dokumen/${name}` });
}
