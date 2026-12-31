import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "ph_admin";
const MAX_AGE = 7 * 24 * 60 * 60;

const secrets = () => {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  if (!password || password.length < 12 || !secret || secret.length < 32) return null;
  return { password, secret };
};

export const adminIsConfigured = () => secrets() !== null;

const digest = (value: string) => createHash("sha256").update(value).digest();
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

// The password is part of the key, so changing it signs everyone out.
const sign = (expires: string, { password, secret }: { password: string; secret: string }) =>
  createHmac("sha256", `${secret}:${password}`).update(expires).digest("hex");

export function passwordMatches(input: string) {
  const s = secrets();
  return s !== null && same(input, s.password);
}

export async function startSession() {
  const s = secrets();
  if (!s) throw new Error("Admin sign-in is not configured");
  const expires = String(Date.now() + MAX_AGE * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, s)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isSignedIn() {
  const s = secrets();
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!s || !expires || !signature) return false;
  return same(signature, sign(expires, s)) && Number(expires) > Date.now();
}

export async function requireAdmin() {
  if (!(await isSignedIn())) redirect("/admin/login");
}
