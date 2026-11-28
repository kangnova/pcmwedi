import { NextResponse } from "next/server";
import { verifyLogin, createSession, SESSION_COOKIE } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const username = (body?.username ?? "").trim();
  const password = body?.password ?? "";

  if (!username || !password) {
    return NextResponse.json(
      { ok: false, error: "Username dan password wajib diisi." },
      { status: 400 },
    );
  }

  const user = verifyLogin(username, password);
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Username atau password salah." },
      { status: 401 },
    );
  }

  const token = createSession(user.id);
  const res = NextResponse.json({ ok: true, role: user.role });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
  return res;
}
