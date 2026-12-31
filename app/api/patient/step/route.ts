import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { notify } from "@/lib/notify";

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const digits = (v: unknown) => str(v).replace(/\D/g, "");
const GENDERS = ["Female", "Male", "Other"];
const BLOODS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "auth" }, { status: 401 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ errors: { form: "Invalid request" } }, { status: 400 }); }
  const step = Number(b.step);
  if (![1, 2, 3].includes(step)) return NextResponse.json({ errors: { form: "Invalid step" } }, { status: 400 });

  const [st] = await sql`SELECT step1_at, step2_at FROM patient_profiles WHERE user_id=${user.id}`;
  if ((step === 2 && !st?.step1_at) || (step === 3 && !st?.step2_at))
    return NextResponse.json({ errors: { form: `Complete step ${step - 1} first` } }, { status: 409 });

  const errors: Record<string, string> = {};
  try {
    if (step === 1) {
      const mobile = digits(b.mobile), abha = digits(b.abha);
      if (!/^[6-9]\d{9}$/.test(mobile)) errors.mobile = "Enter a 10 digit mobile number";
      if (abha && abha.length !== 14) errors.abha = "ABHA number has 14 digits";
      if (b.consent !== true) errors.consent = "Consent is needed to continue";
      if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });
      await sql.transaction([
        sql`UPDATE users SET mobile=${mobile} WHERE id=${user.id}`,
        sql`INSERT INTO patient_profiles (user_id, abha, consent_at, step1_at)
            VALUES (${user.id}, ${abha || null}, now(), now())
            ON CONFLICT (user_id) DO UPDATE SET abha=EXCLUDED.abha, consent_at=now(), step1_at=now()`,
      ]);
    } else if (step === 2) {
      const v = {
        dob: str(b.dob), gender: str(b.gender), blood: str(b.blood_group), address: str(b.address), city: str(b.city),
        pin: digits(b.pincode), en: str(b.emergency_name), ep: digits(b.emergency_phone),
        cond: str(b.conditions), all: str(b.allergies),
      };
      if (!v.dob || Number.isNaN(Date.parse(v.dob)) || new Date(v.dob) > new Date()) errors.dob = "Enter a valid date";
      if (!GENDERS.includes(v.gender)) errors.gender = "Select one";
      if (v.blood && !BLOODS.includes(v.blood)) errors.blood_group = "Select one";
      if (v.address.length < 5) errors.address = "Enter your address";
      if (v.city.length < 2) errors.city = "Enter your city";
      if (!/^\d{6}$/.test(v.pin)) errors.pincode = "6 digit PIN";
      if (v.en.length < 2) errors.emergency_name = "Enter a name";
      if (!/^[6-9]\d{9}$/.test(v.ep)) errors.emergency_phone = "10 digit mobile";
      if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });
      await sql`UPDATE patient_profiles SET dob=${v.dob}, gender=${v.gender}, blood_group=${v.blood || null},
                address=${v.address}, city=${v.city}, pincode=${v.pin}, emergency_name=${v.en}, emergency_phone=${v.ep},
                conditions=${v.cond || null}, allergies=${v.all || null}, step2_at=now() WHERE user_id=${user.id}`;
    } else {
      if (b.confirm !== true) errors.confirm = "Please confirm to complete";
      const files = Array.isArray(b.files) ? (b.files as { name?: unknown; size?: unknown; type?: unknown }[]).slice(0, 20) : [];
      if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });
      await sql.transaction([
        ...files.map((f) => sql`INSERT INTO patient_records (user_id, file_name, file_size, mime_type)
            VALUES (${user.id}, ${str(f.name).slice(0, 200)}, ${Number(f.size) || null}, ${str(f.type).slice(0, 100) || null})`),
        sql`UPDATE patient_profiles SET step3_at=now() WHERE user_id=${user.id}`,
      ]);
    }
  } catch (e) {
    const err = e as { code?: string; message?: string };
    if (err.code === "23505") {
      const field = `${err.message}`.includes("abha") ? "abha" : "mobile";
      return NextResponse.json({ errors: { [field]: `This ${field === "abha" ? "ABHA" : "mobile"} number is already registered` } }, { status: 422 });
    }
    throw e;
  }
  const msg = [
    ["Identity verified", "Your mobile number and consent are saved."],
    ["Health profile completed", "Your personal, contact and health details are saved."],
    ["Registration complete", "Your records are in. Welcome to your dashboard."],
  ][step - 1];
  await notify(user.id, msg[0], msg[1]);
  return NextResponse.json({ ok: true });
}
