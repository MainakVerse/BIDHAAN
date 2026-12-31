import { Redis } from "@upstash/redis";
import { randomBytes } from "crypto";
import { cookies } from "next/headers";

export const redis = Redis.fromEnv();
const COOKIE = "bid_session";
const TTL = 60 * 60 * 24 * 7; // 7 days

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("hex");
  await redis.set(`sess:${token}`, userId, { ex: TTL });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: TTL,
  });
}

export async function getSessionUserId(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  return (await redis.get<string>(`sess:${token}`)) ?? null;
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await redis.del(`sess:${token}`);
  jar.delete(COOKIE);
}

/** fixed-window limiter; true = allowed */
export async function rateLimit(key: string, max: number, windowSec: number) {
  const k = `rl:${key}`;
  const n = await redis.incr(k);
  if (n === 1) await redis.expire(k, windowSec);
  return n <= max;
}
