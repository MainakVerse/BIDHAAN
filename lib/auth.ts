import { sql } from "./db";
import { getSessionUserId } from "./session";

export type User = { id: string; bidhaan_id: string; name: string; email: string };

export async function getCurrentUser(): Promise<User | null> {
  const id = await getSessionUserId();
  if (!id) return null;
  const rows = await sql`SELECT id, bidhaan_id, name, email FROM users WHERE id=${id} AND status='active'`;
  return (rows[0] as User) ?? null;
}

export async function logEvent(userId: string | null, kind: string, req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  await sql`INSERT INTO auth_events (user_id, kind, ip, user_agent)
            VALUES (${userId}, ${kind}, ${ip}, ${req.headers.get("user-agent")})`;
}

export const clientIp = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
