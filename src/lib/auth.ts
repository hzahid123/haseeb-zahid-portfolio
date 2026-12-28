import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE = "hz_admin";

function expectedToken(): string {
  const password = process.env.ADMIN_PASSWORD ?? "";
  return createHash("sha256").update(`hz-admin:${password}`).digest("hex");
}

export function checkPassword(input: string): boolean {
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!password || !input) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(password);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function isAdmin(): Promise<boolean> {
  if (!process.env.ADMIN_PASSWORD) return false;
  const jar = await cookies();
  return jar.get(ADMIN_COOKIE)?.value === expectedToken();
}

export function adminToken(): string {
  return expectedToken();
}
