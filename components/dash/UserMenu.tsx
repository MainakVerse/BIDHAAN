"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, LayoutGrid, LogOut } from "lucide-react";

export default function UserMenu({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const initials = name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="dx-user" ref={ref}>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="dx-av">{initials}</span>
        <b>{name}</b>
        <ChevronDown strokeWidth={2.4} />
      </button>
      {open && (
        <div className="dx-menu">
          <Link href="/modules"><LayoutGrid strokeWidth={2} /> Modules</Link>
          <button type="button" onClick={async () => { await fetch("/api/auth/logout", { method: "POST" }); window.location.href = "/"; }}>
            <LogOut strokeWidth={2} /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}
