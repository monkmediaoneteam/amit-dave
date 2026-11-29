"use server";

import { ensureSchema, hasDb, sql } from "@/lib/db";

export type SendResult = { ok: true } | { ok: false; reason: "nodb" | "invalid" | "error" };

const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);

/**
 * Public contact form. Stores the enquiry in Postgres, where the admin panel
 * lists it. Inputs are untrusted: trimmed, length-capped and validated here.
 */
export async function sendMessage(form: FormData): Promise<SendResult> {
  // Honeypot: a field people never see. Bots that fill it get a quiet success.
  if (clean(form.get("website"), 200)) return { ok: true };

  const name = clean(form.get("name"), 200);
  const email = clean(form.get("email"), 320);
  const org = clean(form.get("org"), 200);
  const topic = clean(form.get("topic"), 120);
  const message = clean(form.get("message"), 5000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) return { ok: false, reason: "invalid" };
  if (!hasDb) return { ok: false, reason: "nodb" };

  try {
    await ensureSchema();
    // Flood guard: refuse when more than 30 enquiries arrived in the last hour.
    const [{ n }] = await sql()`select count(*)::int as n from messages where created_at > now() - interval '1 hour'`;
    if (n >= 30) return { ok: false, reason: "error" };
    await sql()`insert into messages (name, email, org, topic, message) values (${name}, ${email}, ${org}, ${topic}, ${message})`;
    return { ok: true };
  } catch (e) {
    console.error("[contact] could not store the message", e);
    return { ok: false, reason: "error" };
  }
}
