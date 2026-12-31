import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { NAV, fmtAbha, fmtDate } from "@/lib/dash";
import { FileText, Bell } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Section({ params, searchParams }: {
  params: Promise<{ section: string }>; searchParams: Promise<{ q?: string }>;
}) {
  const { section } = await params;
  const { q } = await searchParams;
  const nav = NAV.find((n) => n.href === `/dashboard/${section}`);
  if (!nav) notFound();
  const user = (await getCurrentUser())!;
  let body: React.ReactNode;

  if (section === "profile") {
    const [p] = await sql`SELECT u.mobile, u.email, p.abha, to_char(p.dob,'DD Mon YYYY') AS dob, p.gender, p.blood_group, p.address, p.city,
      p.pincode, p.emergency_name, p.emergency_phone, p.conditions, p.allergies FROM users u
      LEFT JOIN patient_profiles p ON p.user_id=u.id WHERE u.id=${user.id}`;
    const rows: [string, string | null][] = [
      ["Full name", user.name], ["Bidhaan ID", user.bidhaan_id], ["Email", p.email], ["Mobile", p.mobile],
      ["ABHA number", fmtAbha(p.abha)], ["Date of birth", p.dob], ["Gender", p.gender], ["Blood group", p.blood_group],
      ["Address", p.address ? `${p.address}, ${p.city} - ${p.pincode}` : null],
      ["Emergency contact", p.emergency_name ? `${p.emergency_name} (${p.emergency_phone})` : null],
      ["Conditions", p.conditions], ["Allergies", p.allergies],
    ];
    body = <div className="dx-kv">{rows.map(([k, v]) => <div key={k}><small>{k}</small><b>{v || "Not provided"}</b></div>)}</div>;
  } else if (section === "records") {
    const like = `%${(q ?? "").trim()}%`;
    const recs = await sql`SELECT file_name, file_size, to_char(created_at,'DD Mon YYYY') AS d FROM patient_records
      WHERE user_id=${user.id} AND file_name ILIKE ${like} ORDER BY created_at DESC LIMIT 50`;
    body = recs.length ? (
      <ul className="dx-files">{recs.map((r, i) => (
        <li key={i}><FileText strokeWidth={1.8} /><span>{r.file_name as string}</span>
          <small>{r.file_size ? `${Math.max(1, Math.round(Number(r.file_size) / 1024))} KB · ` : ""}{r.d as string}</small></li>
      ))}</ul>
    ) : <p className="dx-empty">{q ? `No records match "${q}".` : "No records yet. Use Upload medical document on the Overview."}</p>;
  } else if (section === "notifications") {
    const ns = await sql`SELECT title, body, created_at, read_at IS NULL AS unread FROM notifications WHERE user_id=${user.id} ORDER BY created_at DESC LIMIT 50`;
    await sql`UPDATE notifications SET read_at=now() WHERE user_id=${user.id} AND read_at IS NULL`;
    body = ns.length ? (
      <ul className="dx-files">{ns.map((n, i) => (
        <li key={i}><Bell strokeWidth={1.8} /><span><b>{n.title as string}</b><br /><em>{(n.body as string) ?? ""}</em></span>
          <small>{fmtDate(n.created_at as string)}{n.unread ? " · new" : ""}</small></li>
      ))}</ul>
    ) : <p className="dx-empty">No notifications.</p>;
  } else {
    body = <p className="dx-empty">This section is coming soon.</p>;
  }

  return (
    <div className="dx-body dx-page">
      <h1 className="dx-ph">{nav.label}</h1>
      <section className="dx-card dx-panel">{body}</section>
    </div>
  );
}
