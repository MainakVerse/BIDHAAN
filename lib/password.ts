import { randomBytes, scrypt, timingSafeEqual } from "crypto";

const KEYLEN = 64;
const run = (pw: string, salt: Buffer) =>
  new Promise<Buffer>((res, rej) => scrypt(pw, salt, KEYLEN, (e, k) => (e ? rej(e) : res(k))));

export async function hashPassword(pw: string) {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("hex")}$${(await run(pw, salt)).toString("hex")}`;
}

export async function verifyPassword(pw: string, stored: string) {
  const [, s, h] = stored.split("$");
  if (!s || !h) return false;
  const k = await run(pw, Buffer.from(s, "hex"));
  const want = Buffer.from(h, "hex");
  return k.length === want.length && timingSafeEqual(k, want);
}
