import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// Hash password dengan scrypt (built-in Node, tanpa dependensi).
// Format simpanan: "saltHex:hashHex"
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const test = scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(hash, "hex");
  return test.length === storedBuf.length && timingSafeEqual(test, storedBuf);
}
