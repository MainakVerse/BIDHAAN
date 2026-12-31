// Run: npm run db:migrate  (idempotent)
import { neon } from "@neondatabase/serverless";
import { readFileSync } from "fs";

for (const l of readFileSync(new URL("../.env", import.meta.url), "utf8").split(/\r?\n/)) {
  const m = l.match(/^\s*([A-Z_]+)\s*=\s*['"]?(.*?)['"]?\s*$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
}
const sql = neon(process.env.DATABASE_URL);

const MODULES = [
  ["patient", "Patient", "Your record, history and consents", 1],
  ["caregiver", "Caregiver", "Care for a family member", 2],
  ["doctor", "Doctor", "Consultations and prescriptions", 3],
  ["nurse", "Nurse", "Ward care and vitals", 4],
  ["pharmacist", "Pharmacist", "Dispensing and medicine orders", 5],
  ["ambulance", "Ambulance", "Dispatch and live tracking", 6],
  ["inventory", "Inventory", "Stock, supplies and equipment", 7],
  ["pathology", "Pathology", "Lab tests and reports", 8],
  ["operations", "Operations", "Beds, OT and hospital flow", 9],
  ["billing", "Billing", "Invoices, insurance and claims", 10],
];

await sql`CREATE EXTENSION IF NOT EXISTS pgcrypto`;
await sql`CREATE SEQUENCE IF NOT EXISTS bidhaan_id_seq START 10001`;
await sql`CREATE TABLE IF NOT EXISTS users (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  bidhaan_id    text NOT NULL UNIQUE DEFAULT ('BID-' || nextval('bidhaan_id_seq')),
  name          text NOT NULL,
  email         text NOT NULL,
  password_hash text NOT NULL,
  mobile        text,
  status        text NOT NULL DEFAULT 'active' CHECK (status IN ('active','suspended')),
  created_at    timestamptz NOT NULL DEFAULT now(),
  last_login_at timestamptz
)`;
await sql`CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower_idx ON users (lower(email))`;
await sql`CREATE UNIQUE INDEX IF NOT EXISTS users_mobile_idx ON users (mobile) WHERE mobile IS NOT NULL`;
await sql`CREATE TABLE IF NOT EXISTS modules (
  key         text PRIMARY KEY,
  label       text NOT NULL,
  description text NOT NULL,
  sort_order  int NOT NULL
)`;
await sql`CREATE TABLE IF NOT EXISTS user_modules (
  user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  module_key text NOT NULL REFERENCES modules(key) ON DELETE CASCADE,
  granted_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, module_key)
)`;
await sql`CREATE TABLE IF NOT EXISTS patient_profiles (
  user_id    uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  dob        date,
  abha       text UNIQUE,
  consent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
)`;
for (const c of ["gender","blood_group","address","city","pincode","emergency_name","emergency_phone","conditions","allergies","marital_status","occupation","language","abha_address","emergency_relation","medical_history","family_history"])
  await sql.query(`ALTER TABLE patient_profiles ADD COLUMN IF NOT EXISTS ${c} text`);
for (const c of ["step1_at","step2_at","step3_at"])
  await sql.query(`ALTER TABLE patient_profiles ADD COLUMN IF NOT EXISTS ${c} timestamptz`);
await sql`UPDATE patient_profiles p SET step1_at = p.consent_at
          FROM users u WHERE u.id = p.user_id AND p.step1_at IS NULL AND p.consent_at IS NOT NULL AND u.mobile IS NOT NULL`;
await sql`CREATE TABLE IF NOT EXISTS patient_records (
  id         bigserial PRIMARY KEY,
  user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  file_name  text NOT NULL,
  file_size  bigint,
  mime_type  text,
  created_at timestamptz NOT NULL DEFAULT now()
)`;
await sql`CREATE TABLE IF NOT EXISTS appointments (
  id        bigserial PRIMARY KEY,
  user_id   uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind      text NOT NULL CHECK (kind IN ('consultation','diagnostic')),
  title     text NOT NULL,
  location  text,
  starts_at timestamptz NOT NULL,
  status    text NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled','completed','cancelled')),
  created_at timestamptz NOT NULL DEFAULT now()
)`;
await sql`CREATE TABLE IF NOT EXISTS prescriptions (
  id         bigserial PRIMARY KEY,
  user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title      text NOT NULL,
  doctor     text,
  valid_till date,
  created_at timestamptz NOT NULL DEFAULT now()
)`;
await sql`CREATE TABLE IF NOT EXISTS lab_reports (
  id          bigserial PRIMARY KEY,
  user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       text NOT NULL,
  lab         text,
  created_at  timestamptz NOT NULL DEFAULT now()
)`;
await sql`CREATE TABLE IF NOT EXISTS provider_links (
  id         bigserial PRIMARY KEY,
  user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name       text NOT NULL,
  kind       text,
  created_at timestamptz NOT NULL DEFAULT now()
)`;
await sql`CREATE TABLE IF NOT EXISTS notifications (
  id         bigserial PRIMARY KEY,
  user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title      text NOT NULL,
  body       text,
  read_at    timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
)`;
await sql`CREATE TABLE IF NOT EXISTS auth_events (
  id         bigserial PRIMARY KEY,
  user_id    uuid REFERENCES users(id) ON DELETE SET NULL,
  kind       text NOT NULL CHECK (kind IN ('signup','login','login_failed','logout')),
  ip         text,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now()
)`;
for (const [key, label, description, order] of MODULES) {
  await sql`INSERT INTO modules (key,label,description,sort_order) VALUES (${key},${label},${description},${order})
            ON CONFLICT (key) DO UPDATE SET label=EXCLUDED.label, description=EXCLUDED.description, sort_order=EXCLUDED.sort_order`;
}
console.log("migrated; tables:", (await sql`SELECT tablename FROM pg_tables WHERE schemaname='public' ORDER BY 1`).map(r => r.tablename).join(", "));
