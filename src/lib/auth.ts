import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ensureSchema, hasDb, sql } from "./db";

/**
 * Admin sign-in: the admin's email (ADMIN_EMAIL) and password (ADMIN_PASSWORD),
 * then a signed, http-only session cookie. Every admin page and every admin action calls `requireAdmin()` or
 * `isAdmin()` itself; hiding a page is not treated as protection.
 */
const COOKIE = "admin_session";
const DAYS = 7;

export const adminEmail = () => (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
export const adminConfigured = () =>
  (process.env.ADMIN_PASSWORD ?? "").length >= 10 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail());

function secret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    createHash("sha256").update(`${adminEmail()}|${process.env.ADMIN_PASSWORD}|${process.env.DATABASE_URL ?? ""}`).digest("hex")
  );
}
const sign = (exp: string) => createHmac("sha256", secret()).update(exp).digest("hex");
const same = (a: string, b: string) => {
  const [x, y] = [createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest()];
  return timingSafeEqual(x, y);
};

export async function isAdmin(): Promise<boolean> {
  if (!adminConfigured()) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  const [exp, mac] = value.split(".");
  if (!exp || !mac || !/^\d+$/.test(exp)) return false;
  return Number(exp) > Date.now() && same(mac, sign(exp));
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

/** Returns null on success, otherwise the message to show. */
export async function signIn(email: string, password: string): Promise<string | null> {
  if (!adminConfigured()) return "The admin panel is not set up yet.";

  // Slow down guessing: at most 8 failed attempts in any 15 minutes.
  if (hasDb) {
    try {
      await ensureSchema();
      const [{ n }] = await sql()`select count(*)::int as n from login_attempts where at > now() - interval '15 minutes'`;
      if (n >= 8) return "Too many attempts. Please wait 15 minutes and try again.";
    } catch (e) {
      console.error("[auth] could not check login attempts", e);
    }
  }

  // Both are always compared, so the response does not reveal which one was wrong.
  const emailOk = same(email.trim().toLowerCase(), adminEmail());
  const passwordOk = same(password, process.env.ADMIN_PASSWORD as string);
  if (!(emailOk && passwordOk)) {
    await new Promise((r) => setTimeout(r, 700));
    if (hasDb) {
      try {
        await sql()`insert into login_attempts default values`;
        await sql()`delete from login_attempts where at < now() - interval '1 day'`;
      } catch {}
    }
    return "That email or password is not correct.";
  }

  const exp = String(Date.now() + DAYS * 864e5);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DAYS * 86400,
  });
  return null;
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}
