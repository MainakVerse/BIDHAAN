import QRCode from "qrcode";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { fmtAbha } from "@/lib/dash";

const esc = (s: string) => s.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]!);

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const [p] = await sql`SELECT u.mobile, p.abha, to_char(p.dob,'DD Mon YYYY') AS dob, p.blood_group
    FROM users u LEFT JOIN patient_profiles p ON p.user_id=u.id WHERE u.id=${user.id}`;
  const qr = (await QRCode.toString(`bidhaan:${user.bidhaan_id}${p.abha ? `|abha:${p.abha}` : ""}`, { type: "svg", margin: 0, color: { dark: "#0d1b1a", light: "#ffffff" } }))
    .replace("<svg ", '<svg x="640" y="150" width="200" height="200" ');
  const t = (x: number, y: number, size: number, w: number, fill: string, s: string) =>
    `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}">${esc(s)}</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="520" viewBox="0 0 900 520">
<rect width="900" height="520" rx="36" fill="#f1faf7"/><rect x="2" y="2" width="896" height="516" rx="34" fill="none" stroke="#bfe3d8" stroke-width="4"/>
<rect width="900" height="110" rx="36" fill="#0a6b57"/><rect y="70" width="900" height="40" fill="#0a6b57"/>
${t(48, 72, 40, 700, "#fff", "Bidhaan")}${t(560, 70, 24, 600, "#c9efe4", "Health Identity Card")}
${t(48, 190, 40, 700, "#0d1b1a", user.name)}${t(48, 235, 24, 400, "#4a4a4a", "Bidhaan ID")}${t(48, 270, 32, 600, "#0d1b1a", user.bidhaan_id)}
${t(48, 320, 24, 400, "#4a4a4a", "ABHA number")}${t(48, 355, 32, 600, "#0d1b1a", fmtAbha(p.abha as string) ?? "Not linked")}
${t(48, 410, 22, 400, "#4a4a4a", "Mobile")}${t(48, 442, 28, 600, "#0d1b1a", p.mobile ? `+91 ${p.mobile}` : "-")}
${t(330, 410, 22, 400, "#4a4a4a", "Date of birth")}${t(330, 442, 28, 600, "#0d1b1a", (p.dob as string) ?? "-")}
${t(560, 410, 22, 400, "#4a4a4a", "Blood group")}${t(560, 442, 28, 600, "#0d1b1a", (p.blood_group as string) ?? "-")}
<rect x="624" y="134" width="232" height="232" rx="20" fill="#fff"/>${qr}
</svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml", "Content-Disposition": `attachment; filename="bidhaan-${user.bidhaan_id}.svg"` } });
}
