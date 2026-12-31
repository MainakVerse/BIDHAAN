import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "auth" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const files = (Array.isArray(b.files) ? b.files : []).slice(0, 20) as { name?: unknown; size?: unknown; type?: unknown }[];
  const s = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
  const valid = files.filter((f) => s(f.name, 200));
  if (!valid.length) return NextResponse.json({ error: "No files" }, { status: 422 });
  await sql.transaction(valid.map((f) => sql`INSERT INTO patient_records (user_id, file_name, file_size, mime_type)
    VALUES (${user.id}, ${s(f.name, 200)}, ${Number(f.size) || null}, ${s(f.type, 100) || null})`));
  return NextResponse.json({ ok: true, count: valid.length });
}
