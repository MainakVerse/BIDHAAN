import { redirect } from "next/navigation";
import { Search, Bell } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import Sidebar from "@/components/dash/Sidebar";
import UserMenu from "@/components/dash/UserMenu";

export const dynamic = "force-dynamic";

export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/");
  const [s] = await sql`SELECT (p.step1_at IS NOT NULL AND p.step2_at IS NOT NULL AND p.step3_at IS NOT NULL) AS complete,
      (SELECT count(*) FROM notifications n WHERE n.user_id=${user.id} AND n.read_at IS NULL)::int AS unread
    FROM users u LEFT JOIN patient_profiles p ON p.user_id=u.id WHERE u.id=${user.id}`;
  if (!s?.complete) redirect("/modules");
  const unread = s.unread as number;
  return (
    <div className="dx">
      <Sidebar unread={unread} />
      <div className="dx-main">
        <header className="dx-top">
          <form action="/dashboard/records" className="dx-search">
            <Search strokeWidth={2} />
            <input name="q" placeholder="Search records, reports, doctors or hospitals" autoComplete="off" />
          </form>
          <a href="/dashboard/notifications" className="dx-bell" aria-label="Notifications">
            <Bell strokeWidth={1.8} />{unread > 0 && <i />}
          </a>
          <UserMenu name={user.name} />
        </header>
        {children}
      </div>
    </div>
  );
}
