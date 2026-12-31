"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House, Settings, FolderOpen, CalendarDays, Pill, FlaskConical, Share2, Hospital, Bell, Cog, Headset, ArrowUpRight,
} from "lucide-react";
import { Logo } from "../icons";
import { NAV } from "@/lib/dash";

const ICONS = { home: House, profile: Settings, records: FolderOpen, appointments: CalendarDays, meds: Pill, lab: FlaskConical,
  sharing: Share2, providers: Hospital, bell: Bell, settings: Cog };

export default function Sidebar({ unread }: { unread: number }) {
  const path = usePathname();
  return (
    <aside className="dx-side">
      <Link href="/" className="dx-logo"><Logo size={45} /><span>Bidhaan</span></Link>
      <nav>
        {NAV.map((n) => {
          const Icon = ICONS[n.icon];
          const on = n.href === "/dashboard" ? path === "/dashboard" : path.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} className={"dx-nav" + (on ? " on" : "")}>
              <Icon strokeWidth={1.7} />
              <span>{n.label}</span>
              {n.icon === "bell" && unread > 0 && <i className="dx-badge">{unread > 9 ? "9+" : unread}</i>}
            </Link>
          );
        })}
      </nav>
      <div className="dx-help">
        <div className="dx-help-top">
          <Headset strokeWidth={1.8} />
          <div><b>Need help?</b><p>Get support for your account or health records.</p></div>
        </div>
        <Link href="/#help" className="dx-help-btn">Help centre <ArrowUpRight strokeWidth={2.4} /></Link>
      </div>
    </aside>
  );
}
