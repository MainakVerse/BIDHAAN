import { sql } from "./db";

export async function notify(userId: string, title: string, body?: string) {
  await sql`INSERT INTO notifications (user_id, title, body) VALUES (${userId}, ${title}, ${body ?? null})`;
}
