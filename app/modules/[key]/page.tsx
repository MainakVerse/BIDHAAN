import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ModulePage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/");
  const [m] = await sql`SELECT m.label, m.description FROM modules m
    JOIN user_modules um ON um.module_key = m.key WHERE m.key=${key} AND um.user_id=${user.id}`;
  if (!m) notFound();
  return (
    <main className="mod-page">
      <Link href="/modules" className="back">← Modules</Link>
      <h1 style={{ marginTop: "2rem" }}>{m.label as string}</h1>
      <p style={{ color: "var(--muted)", marginTop: ".8rem" }}>{m.description as string}. Coming soon.</p>
    </main>
  );
}
