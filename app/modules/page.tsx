import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import ModuleGrid, { type Mod } from "@/components/ModuleGrid";
import LogoutButton from "@/components/LogoutButton";

export const dynamic = "force-dynamic";

export default async function Modules() {
  const user = await getCurrentUser();
  if (!user) redirect("/");
  const rows = (await sql`
    SELECT m.key, m.label, m.description, (um.user_id IS NOT NULL) AS granted
    FROM modules m LEFT JOIN user_modules um ON um.module_key = m.key AND um.user_id = ${user.id}
    ORDER BY m.sort_order`) as Mod[];
  const [pp] = await sql`SELECT (step1_at IS NOT NULL AND step2_at IS NOT NULL AND step3_at IS NOT NULL) AS complete
                         FROM patient_profiles WHERE user_id=${user.id}`;
  if (pp?.complete) for (const r of rows) if (r.key === "patient") r.href = "/dashboard";
  return (
    <main className="mod-page">
      <header className="mod-head">
        <div>
          <h1>Welcome, {user.name.split(" ")[0]}</h1>
          <p>{user.bidhaan_id} · Choose a module to continue</p>
        </div>
        <LogoutButton />
      </header>
      <ModuleGrid modules={rows} />
    </main>
  );
}
