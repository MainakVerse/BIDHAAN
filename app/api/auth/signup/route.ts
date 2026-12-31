import { NextResponse } from "next/server";
import { signup } from "@/lib/signup";
import { clientIp } from "@/lib/auth";
import { rateLimit } from "@/lib/session";

export async function POST(req: Request) {
  if (!(await rateLimit(`signup:${clientIp(req)}`, 10, 3600)))
    return NextResponse.json({ errors: { id: "Too many attempts. Try later." } }, { status: 429 });
  let b: Record<string, string>;
  try { b = await req.json(); } catch { return NextResponse.json({ errors: { id: "Invalid request" } }, { status: 400 }); }
  const r = await signup(req, { name: b.name ?? "", email: b.id ?? "", password: b.password ?? "" });
  if ("errors" in r) return NextResponse.json(r, { status: 422 });
  return NextResponse.json({ ok: true, next: "/modules" }, { status: 201 });
}
