import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { createSession, rateLimit } from "@/lib/session";
import { clientIp, logEvent } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    return await handle(req);
  } catch (e) {
    console.error("login failed:", e);
    return NextResponse.json({ errors: { password: "Service unavailable. Try again shortly." } }, { status: 503 });
  }
}

async function handle(req: Request) {
  let b: Record<string, string>;
  try { b = await req.json(); } catch { return NextResponse.json({ errors: { id: "Invalid request" } }, { status: 400 }); }
  const id = (b.id ?? "").trim();
  const pw = b.password ?? "";
  if (!id || !pw) return NextResponse.json({ errors: { id: "Enter your email or ID and password" } }, { status: 422 });

  if (!(await rateLimit(`login:${clientIp(req)}:${id.toLowerCase()}`, 8, 900)))
    return NextResponse.json({ errors: { password: "Too many attempts. Try in 15 minutes." } }, { status: 429 });

  const rows = await sql`SELECT id, password_hash, status FROM users
                         WHERE lower(email)=${id.toLowerCase()} OR bidhaan_id=${id.toUpperCase()}`;
  const u = rows[0];
  const ok = u && u.status === "active" && (await verifyPassword(pw, u.password_hash as string));
  if (!ok) {
    await logEvent((u?.id as string) ?? null, "login_failed", req);
    return NextResponse.json({ errors: { password: "Wrong email/ID or password" } }, { status: 401 });
  }
  await sql`UPDATE users SET last_login_at=now() WHERE id=${u.id}`;
  await createSession(u.id as string);
  await logEvent(u.id as string, "login", req);
  return NextResponse.json({ ok: true, next: "/modules" });
}
