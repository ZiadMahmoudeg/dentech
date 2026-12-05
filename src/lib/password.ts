import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const KEY_BYTES = 64;

/** Returns `salt:hash`, both hex — good enough for a demo database. */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, KEY_BYTES).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;

  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, salt, KEY_BYTES);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
