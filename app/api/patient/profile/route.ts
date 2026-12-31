import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const digits = (v: unknown) => str(v).replace(/\D/g, "");
const GENDERS = ["Female", "Male", "Other"];
const BLOODS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const MARITAL = ["Single", "Married", "Divorced", "Widowed"];

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "auth" }, { status: 401 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ errors: { form: "Invalid request" } }, { status: 400 }); }

  const v = {
    name: str(b.name), email: str(b.email).toLowerCase(), mobile: digits(b.mobile), dob: str(b.dob), gender: str(b.gender), blood: str(b.blood_group), marital: str(b.marital_status),
    occupation: str(b.occupation), language: str(b.language), address: str(b.address), city: str(b.city), pin: digits(b.pincode),
    en: str(b.emergency_name), er: str(b.emergency_relation), ep: digits(b.emergency_phone), abha: digits(b.abha),
    abhaAddr: str(b.abha_address), cond: str(b.conditions), allergies: str(b.allergies),
    medHist: str(b.medical_history), famHist: str(b.family_history),
  };
  const errors: Record<string, string> = {};
  if (v.name.length < 2) errors.name = "Enter your full name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) errors.email = "Enter a valid email";
  if (!/^[6-9]\d{9}$/.test(v.mobile)) errors.mobile = "Enter a 10 digit mobile number";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.dob) || new Date(v.dob) > new Date()) errors.dob = "Enter a valid date";
  if (!GENDERS.includes(v.gender)) errors.gender = "Select one";
  if (v.blood && !BLOODS.includes(v.blood)) errors.blood_group = "Select one";
  if (v.marital && !MARITAL.includes(v.marital)) errors.marital_status = "Select one";
  if (v.pin && !/^\d{6}$/.test(v.pin)) errors.pincode = "6 digit PIN";
  if (v.ep && !/^[6-9]\d{9}$/.test(v.ep)) errors.emergency_phone = "10 digit mobile";
  if (v.abha && v.abha.length !== 14) errors.abha = "ABHA number has 14 digits";
  if (Object.values(v).some((x) => x.length > 600)) errors.form = "One of the fields is too long";
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const n = (x: string) => x || null;
  try {
    await sql.transaction([
      sql`UPDATE users SET name=${v.name}, email=${v.email}, mobile=${v.mobile} WHERE id=${user.id}`,
      sql`UPDATE patient_profiles SET dob=${v.dob}, gender=${v.gender}, blood_group=${n(v.blood)}, marital_status=${n(v.marital)},
            occupation=${n(v.occupation)}, language=${n(v.language)}, address=${n(v.address)}, city=${n(v.city)}, pincode=${n(v.pin)},
            emergency_name=${n(v.en)}, emergency_relation=${n(v.er)}, emergency_phone=${n(v.ep)}, abha=${n(v.abha)},
            abha_address=${n(v.abhaAddr)}, conditions=${n(v.cond)}, allergies=${n(v.allergies)},
            medical_history=${n(v.medHist)}, family_history=${n(v.famHist)}
          WHERE user_id=${user.id}`,
    ]);
  } catch (e) {
    const err = e as { code?: string; constraint?: string; message?: string };
    if (err.code === "23505") {
      const m = `${err.constraint ?? ""} ${err.message ?? ""}`;
      const errors = m.includes("mobile") ? { mobile: "This mobile number is already registered" }
        : m.includes("abha") ? { abha: "This ABHA number is already registered" }
        : { email: "This email is already registered" };
      return NextResponse.json({ errors }, { status: 422 });
    }
    throw e;
  }
  return NextResponse.json({ ok: true });
}
