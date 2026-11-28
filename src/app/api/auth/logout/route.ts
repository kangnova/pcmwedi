import { NextResponse } from "next/server";
import { getSessionToken, destroySession, SESSION_COOKIE } from "@/lib/auth";

export async function POST() {
  const token = await getSessionToken();
  if (token) destroySession(token);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    path: "/",
    maxAge: 0,
  });
  return res;
}
