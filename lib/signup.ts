import { randomUUID } from "crypto";
import { sql } from "./db";
import { hashPassword } from "./password";
import { createSession } from "./session";
import { logEvent } from "./auth";
import { notify } from "./notify";

export type SignupInput = {
  name: string; email: string; password: string;
  mobile?: string; dob?: string; abha?: string; consent?: boolean;
};

/** Validates, creates user (+ optional patient profile), grants Patient module, opens session. */
export async function signup(req: Request, b: SignupInput): Promise<{ errors: Record<string, string> } | { ok: true }> {
  const errors: Record<string, string> = {};
  const name = b.name.trim();
  const email = b.email.trim().toLowerCase();
  if (name.length < 2) errors.name = "Enter your full name";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.id = "Enter a valid email";
  if (b.password.length < 8) errors.password = "Minimum 8 characters";
  if (Object.keys(errors).length) return { errors };

  const hash = await hashPassword(b.password);
  const id = randomUUID();
  try {
    // one transaction: no half-created accounts
    await sql.transaction([
      sql`INSERT INTO users (id, name, email, password_hash, mobile)
          VALUES (${id}, ${name}, ${email}, ${hash}, ${b.mobile ?? null})`,
      sql`INSERT INTO user_modules (user_id, module_key) VALUES (${id}, 'patient')`,
      ...(b.dob || b.abha
        ? [sql`INSERT INTO patient_profiles (user_id, dob, abha, consent_at)
               VALUES (${id}, ${b.dob ?? null}, ${b.abha ?? null}, ${b.consent ? new Date().toISOString() : null})`]
        : []),
    ]);
  } catch (e) {
    const err = e as { code?: string; constraint?: string; message?: string };
    if (err.code === "23505") {
      const c = `${err.constraint ?? ""} ${err.message ?? ""}`;
      if (c.includes("mobile")) return { errors: { mobile: "This mobile number is already registered" } };
      if (c.includes("abha")) return { errors: { abha: "This ABHA number is already registered" } };
      return { errors: { id: "This email is already registered" } };
    }
    throw e;
  }
  const user = { id };
  await notify(id, "Welcome to Bidhaan", "Your account is ready. Finish patient registration to unlock your dashboard.");
  await createSession(user.id);
  await logEvent(user.id, "signup", req);
  return { ok: true };
}
