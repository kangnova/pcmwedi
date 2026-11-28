import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { db, updatePassword } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const current = body?.current ?? "";
  const next = body?.next ?? "";

  if (!next || next.length < 6) {
    return NextResponse.json(
      { ok: false, error: "Password baru minimal 6 karakter." },
      { status: 400 },
    );
  }

  const full = db
    .prepare("SELECT password_hash FROM users WHERE id = ?")
    .get(user.id) as { password_hash: string } | undefined;
  if (!full || !verifyPassword(current, full.password_hash)) {
    return NextResponse.json(
      { ok: false, error: "Password lama salah." },
      { status: 401 },
    );
  }

  updatePassword(user.id, hashPassword(next));
  return NextResponse.json({ ok: true });
}
