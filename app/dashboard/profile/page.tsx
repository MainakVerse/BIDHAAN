import QRCode from "qrcode";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { fmtAbha, fmtDate } from "@/lib/dash";
import ProfileView, { type ProfileData } from "@/components/dash/ProfileView";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = (await getCurrentUser())!;
  const [p] = await sql`
    SELECT u.mobile, u.email, p.abha, p.abha_address, to_char(p.dob,'YYYY-MM-DD') AS dob_iso, to_char(p.dob,'DD Mon YYYY') AS dob,
      p.gender, p.blood_group, p.marital_status, p.occupation, p.language, p.address, p.city, p.pincode,
      p.emergency_name, p.emergency_relation, p.emergency_phone, p.conditions, p.allergies, p.medical_history, p.family_history
    FROM users u LEFT JOIN patient_profiles p ON p.user_id=u.id WHERE u.id=${user.id}`;
  const recs = await sql`SELECT file_name, file_size, created_at FROM patient_records WHERE user_id=${user.id} ORDER BY created_at DESC LIMIT 6`;
  const qr = await QRCode.toString(`bidhaan:${user.bidhaan_id}${p.abha ? `|abha:${p.abha}` : ""}`,
    { type: "svg", margin: 0, color: { dark: "#0d1b1a", light: "#0000" } });
  const s = (k: string) => (p[k] as string | null) ?? "";
  const data: ProfileData = {
    name: user.name, bidhaanId: user.bidhaan_id, email: s("email"), mobile: s("mobile"),
    abha: s("abha"), abhaFmt: fmtAbha(p.abha as string | null) ?? "", abhaAddress: s("abha_address"),
    dobIso: s("dob_iso"), dob: s("dob"), gender: s("gender"), blood: s("blood_group"), marital: s("marital_status"),
    occupation: s("occupation"), language: s("language"), address: s("address"), city: s("city"), pincode: s("pincode"),
    emName: s("emergency_name"), emRelation: s("emergency_relation"), emPhone: s("emergency_phone"),
    conditions: s("conditions"), allergies: s("allergies"), medicalHistory: s("medical_history"), familyHistory: s("family_history"),
    records: recs.map((r) => ({
      name: r.file_name as string,
      size: r.file_size ? `${Math.max(1, Math.round(Number(r.file_size) / 1024))} KB` : "",
      date: fmtDate(r.created_at as string),
    })),
  };
  return <ProfileView data={data} qr={qr} />;
}
