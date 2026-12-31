import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "auth" }, { status: 401 });
  const [r] = await sql`
    SELECT u.name, u.mobile, p.abha, to_char(p.dob,'YYYY-MM-DD') AS dob, p.gender, p.blood_group, p.address, p.city,
           p.pincode, p.emergency_name, p.emergency_phone, p.conditions, p.allergies,
           p.consent_at IS NOT NULL AS consent,
           p.step1_at IS NOT NULL AS d1, p.step2_at IS NOT NULL AS d2, p.step3_at IS NOT NULL AS d3,
           (SELECT count(*) FROM patient_records WHERE user_id = u.id)::int AS records
    FROM users u LEFT JOIN patient_profiles p ON p.user_id = u.id WHERE u.id = ${user.id}`;
  const { d1, d2, d3, ...profile } = r;
  return NextResponse.json({ profile, done: [!!d1, !!d2, !!d3] });
}
