export const NAV = [
  { href: "/dashboard", label: "Overview", icon: "home" },
  { href: "/dashboard/profile", label: "My Health Profile", icon: "profile" },
  { href: "/dashboard/records", label: "My Health Records", icon: "records" },
  { href: "/dashboard/appointments", label: "Appointments", icon: "appointments" },
  { href: "/dashboard/medications", label: "Medications & Prescriptions", icon: "meds" },
  { href: "/dashboard/lab-reports", label: "Lab Reports & Diagnostics", icon: "lab" },
  { href: "/dashboard/sharing", label: "Record Sharing & Consent", icon: "sharing" },
  { href: "/dashboard/providers", label: "Healthcare Providers", icon: "providers" },
  { href: "/dashboard/notifications", label: "Notifications", icon: "bell" },
  { href: "/dashboard/settings", label: "Settings & Privacy", icon: "settings" },
] as const;

export const fmtDate = (d: Date | string) =>
  new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(d));
export const fmtTime = (d: Date | string) =>
  new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(new Date(d));
export const greeting = () => {
  const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
  return h < 12 ? "Good morning," : h < 17 ? "Good afternoon," : "Good evening,";
};
export const fmtAbha = (a?: string | null) => (a ? a.replace(/^(\d{2})(\d{4})(\d{4})(\d{4})$/, "$1-$2-$3-$4") : null);
