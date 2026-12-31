import { NextResponse } from "next/server";
import { signup } from "@/lib/signup";
import { clientIp } from "@/lib/auth";
import { rateLimit } from "@/lib/session";

export async function POST(req: Request) {
  if (!(await rateLimit(`signup:${clientIp(req)}`, 10, 3600)))
    return NextResponse.json({ errors: { email: "Too many attempts. Try later." } }, { status: 429 });
  let b: Record<string, string>;
  try { b = await req.json(); } catch { return NextResponse.json({ errors: { name: "Invalid request" } }, { status: 400 }); }

  const errors: Record<string, string> = {};
  const mobile = (b.mobile ?? "").replace(/\D/g, "");
  const abha = (b.abha ?? "").replace(/\D/g, "");
  if (!b.dob || Number.isNaN(Date.parse(b.dob)) || new Date(b.dob) > new Date()) errors.dob = "Enter a valid date";
  if (!/^[6-9]\d{9}$/.test(mobile)) errors.mobile = "Enter a 10 digit mobile number";
  if (abha.length !== 14) errors.abha = "ABHA number has 14 digits";
  if (b.consent !== "yes") errors.consent = "Consent is needed to continue";
  if ((b.name ?? "").trim().length < 2) errors.name = "Enter your full name";
  if (!/^\S+@\S+\.\S+$/.test((b.email ?? "").trim())) errors.email = "Enter a valid email";
  if ((b.password ?? "").length < 8) errors.password = "Minimum 8 characters";
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const r = await signup(req, {
    name: b.name ?? "", email: b.email ?? "", password: b.password ?? "",
    mobile, dob: b.dob, abha, consent: true,
  });
  if ("errors" in r) {
    const { id, ...rest } = r.errors;
    return NextResponse.json({ errors: { ...rest, ...(id ? { email: id } : {}) } }, { status: 422 });
  }
  return NextResponse.json({ ok: true, next: "/modules" }, { status: 201 });
}
