import Link from "next/link";
import QRCode from "qrcode";
import {
  User, CircleCheck, Download, Link2, Share2, CalendarPlus, Pill, FileSearch, FolderOpen, Stethoscope, FlaskConical, Hospital,
  Calendar, FileText, ChevronRight, ArrowRight, ClipboardList,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { fmtAbha, fmtDate, fmtTime, greeting } from "@/lib/dash";
import UploadAction from "@/components/dash/UploadAction";

export const dynamic = "force-dynamic";

export default async function Overview() {
  const user = (await getCurrentUser())!;
  const [p] = await sql`
    SELECT u.mobile, p.abha, to_char(p.dob,'DD Mon YYYY') AS dob, p.blood_group,
      (SELECT count(*) FROM patient_records WHERE user_id=u.id)::int AS records,
      (SELECT count(*) FROM appointments WHERE user_id=u.id AND kind='consultation')::int AS consults,
      (SELECT count(*) FROM prescriptions WHERE user_id=u.id)::int AS rx,
      (SELECT count(*) FROM lab_reports WHERE user_id=u.id)::int AS labs,
      (SELECT count(*) FROM provider_links WHERE user_id=u.id)::int AS providers
    FROM users u LEFT JOIN patient_profiles p ON p.user_id=u.id WHERE u.id=${user.id}`;
  const upcoming = await sql`
    SELECT kind, title, sub, at, till FROM (
      SELECT kind, title, location AS sub, starts_at AS at, false AS till FROM appointments
        WHERE user_id=${user.id} AND status='scheduled' AND starts_at > now()
      UNION ALL
      SELECT 'medication', 'Medication reminder', title, valid_till::timestamptz, true FROM prescriptions
        WHERE user_id=${user.id} AND valid_till >= current_date
    ) x ORDER BY at LIMIT 3`;
  const recent = await sql`
    SELECT kind, title, sub, at FROM (
      SELECT 'record' AS kind, 'Record added' AS title, file_name AS sub, created_at AS at FROM patient_records WHERE user_id=${user.id}
      UNION ALL SELECT 'rx', 'Prescription added', concat_ws(' • ', title, doctor), created_at FROM prescriptions WHERE user_id=${user.id}
      UNION ALL SELECT 'lab', 'Lab report added', concat_ws(' • ', title, lab), created_at FROM lab_reports WHERE user_id=${user.id}
    ) x ORDER BY at DESC LIMIT 3`;

  const abha = fmtAbha(p.abha as string | null);
  const qr = await QRCode.toString(`bidhaan:${user.bidhaan_id}${p.abha ? `|abha:${p.abha}` : ""}`, { type: "svg", margin: 0, color: { dark: "#0d1b1a", light: "#0000" } });
  const stats = [
    { Icon: FolderOpen, label: "Health records", n: p.records },
    { Icon: Stethoscope, label: "Consultations", n: p.consults },
    { Icon: Pill, label: "Prescriptions", n: p.rx },
    { Icon: FlaskConical, label: "Lab reports", n: p.labs },
    { Icon: Hospital, label: "Connected providers", n: p.providers },
  ];
  const upIcon = (k: string) => (k === "consultation" ? Calendar : k === "diagnostic" ? FlaskConical : Pill);
  const recIcon = (k: string) => (k === "lab" ? FlaskConical : k === "rx" ? Pill : FileText);

  return (
    <div className="dx-body">
      <section className="dx-hero">
        <p>{greeting()}</p>
        <h1>{user.name}</h1>
        <span>Your health records, in one place, under your control.</span>
        <div className="dx-sky" aria-hidden />
      </section>

      <div className="dx-row1">
        <section className="dx-card dx-id">
          <div className="dx-id-head">
            <h2>Your Health Identity</h2>
            {abha ? <span className="dx-pill"><CircleCheck strokeWidth={2.4} /> ABHA Linked</span>
                  : <span className="dx-pill off">ABHA not linked</span>}
          </div>
          <div className="dx-id-mid">
            <span className="dx-idav"><User strokeWidth={1.6} /></span>
            <div className="dx-id-name">
              <b>{user.name}</b>
              <small>ABHA number</small>
              <strong>{abha ?? "Not linked"}</strong>
            </div>
            <div className="dx-qr" dangerouslySetInnerHTML={{ __html: qr }} aria-label="Health identity QR code" />
          </div>
          <div className="dx-id-stats">
            <div><small>Mobile number</small><b>{p.mobile ? `+91 ${String(p.mobile).replace(/(\d{5})(\d{5})/, "$1 $2")}` : "—"}</b></div>
            <div><small>Date of birth</small><b>{(p.dob as string) ?? "—"}</b></div>
            <div><small>Blood group</small><b>{(p.blood_group as string) ?? "—"}</b></div>
          </div>
          <a href="/api/patient/card" download className="dx-dl"><Download strokeWidth={2} /> Download health identity card</a>
        </section>

        <section className="dx-card dx-qa-card">
          <h2>Quick actions</h2>
          <div className="dx-qa-grid">
            <UploadAction />
            <Link href="/dashboard/profile" className="dx-qa"><Link2 strokeWidth={1.8} /><span>Link<br />ABHA</span></Link>
            <Link href="/dashboard/sharing" className="dx-qa"><Share2 strokeWidth={1.8} /><span>Share<br />health records</span></Link>
            <Link href="/dashboard/appointments" className="dx-qa"><CalendarPlus strokeWidth={1.8} /><span>Book<br />appointment</span></Link>
            <Link href="/dashboard/medications" className="dx-qa"><Pill strokeWidth={1.8} /><span>View<br />prescriptions</span></Link>
            <Link href="/dashboard/lab-reports" className="dx-qa"><FileSearch strokeWidth={1.8} /><span>View<br />lab reports</span></Link>
          </div>
        </section>
      </div>

      <div className="dx-stats">
        {stats.map(({ Icon, label, n }) => (
          <div key={label} className="dx-card dx-stat">
            <span className="dx-sic"><Icon strokeWidth={1.7} /></span>
            <div><small>{label}</small><b>{n as number}</b></div>
          </div>
        ))}
      </div>

      <div className="dx-row3">
        <section className="dx-card dx-list">
          <div className="dx-lh"><h2>Upcoming activities</h2><Link href="/dashboard/appointments">View all <ArrowRight strokeWidth={2.4} /></Link></div>
          {upcoming.length ? upcoming.map((a, i) => {
            const Icon = upIcon(a.kind as string);
            return (
              <div key={i} className="dx-item">
                <span className="dx-sic sm"><Icon strokeWidth={1.7} /></span>
                <div className="dx-it"><b>{a.title as string}</b><small>{(a.sub as string) ?? ""}</small></div>
                <div className="dx-when">{a.till ? `Till ${fmtDate(a.at as string)}` : <>{fmtDate(a.at as string)}<br />{fmtTime(a.at as string)}</>}</div>
                <ChevronRight strokeWidth={2.2} />
              </div>
            );
          }) : <p className="dx-empty"><ClipboardList strokeWidth={1.6} />Nothing scheduled yet.</p>}
        </section>
        <section className="dx-card dx-list">
          <div className="dx-lh"><h2>Recent health activity</h2><Link href="/dashboard/records">View all <ArrowRight strokeWidth={2.4} /></Link></div>
          {recent.length ? recent.map((a, i) => {
            const Icon = recIcon(a.kind as string);
            return (
              <div key={i} className="dx-item">
                <span className="dx-sic sm"><Icon strokeWidth={1.7} /></span>
                <div className="dx-it"><b>{a.title as string}</b><small>{(a.sub as string) ?? ""}</small></div>
                <div className="dx-when">{fmtDate(a.at as string)}</div>
              </div>
            );
          }) : <p className="dx-empty"><FileText strokeWidth={1.6} />No activity yet. Upload your first record.</p>}
        </section>
      </div>
    </div>
  );
}
