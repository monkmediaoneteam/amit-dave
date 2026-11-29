"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { defaults, isDocKey } from "@/content/defaults";
import { isAdmin, signIn, signOut } from "@/lib/auth";
import { schemaFor } from "@/lib/content";
import { ensureSchema, hasDb, sql } from "@/lib/db";
import { conform } from "@/lib/schema";

/** Every action below checks the session itself; none relies on the page that rendered the form. */
type Result = { ok: true; message?: string } | { ok: false; message: string };

const NO_DB = "No database is connected. Set DATABASE_URL to the Neon connection string.";
const SESSION_ENDED = "Your session has ended. Please sign in again.";
const DENIED: Result = { ok: false, message: SESSION_ENDED };

export async function login(_: string | null, form: FormData): Promise<string | null> {
  const error = await signIn(String(form.get("email") ?? ""), String(form.get("password") ?? ""));
  if (error) return error;
  redirect("/admin");
}

export async function logout() {
  await signOut();
  redirect("/admin/login");
}

export async function saveDoc(key: string, json: string): Promise<Result> {
  if (!(await isAdmin())) return DENIED;
  if (!isDocKey(key)) return { ok: false, message: "Unknown section." };
  if (!hasDb) return { ok: false, message: NO_DB };
  if (json.length > 400_000) return { ok: false, message: "This section is too large to save." };

  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return { ok: false, message: "The changes could not be read." };
  }
  // Force the saved value into the shape the pages expect, whatever was sent.
  const data = conform(schemaFor(key), parsed, defaults[key]);

  try {
    await ensureSchema();
    await sql()`insert into site_content (key, data) values (${key}, ${sql().json(data as never)})
      on conflict (key) do update set data = excluded.data, updated_at = now()`;
  } catch (e) {
    console.error("[admin] save failed", e);
    return { ok: false, message: "The database did not accept the change. Nothing was saved." };
  }
  revalidatePath("/", "layout");
  return { ok: true, message: "Saved. The site is updated." };
}

/** Discards the saved copy so the section goes back to the content that ships with the code. */
export async function resetDoc(key: string): Promise<Result> {
  if (!(await isAdmin())) return DENIED;
  if (!isDocKey(key)) return { ok: false, message: "Unknown section." };
  if (!hasDb) return { ok: false, message: NO_DB };
  try {
    await ensureSchema();
    await sql()`delete from site_content where key = ${key}`;
  } catch (e) {
    console.error("[admin] reset failed", e);
    return { ok: false, message: "The database did not accept the change." };
  }
  revalidatePath("/", "layout");
  return { ok: true, message: "Restored to the original content." };
}

const TYPES: Record<string, (b: Buffer) => boolean> = {
  "image/jpeg": (b) => b[0] === 0xff && b[1] === 0xd8,
  "image/png": (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  "image/webp": (b) => b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WEBP",
};

export async function uploadImage(form: FormData): Promise<{ ok: true; url: string } | { ok: false; message: string }> {
  if (!(await isAdmin())) return { ok: false, message: SESSION_ENDED };
  if (!hasDb) return { ok: false, message: NO_DB };
  const file = form.get("file");
  if (!(file instanceof File)) return { ok: false, message: "No file was received." };
  if (file.size > 4_000_000) return { ok: false, message: "The picture is larger than 4 MB." };
  const bytes = Buffer.from(await file.arrayBuffer());
  // Trust the file's own signature, not the type the browser reports.
  const mime = Object.keys(TYPES).find((t) => TYPES[t](bytes));
  if (!mime) return { ok: false, message: "Please upload a JPEG, PNG or WebP picture." };

  const id = randomUUID();
  try {
    await ensureSchema();
    await sql()`insert into site_images (id, mime, bytes) values (${id}, ${mime}, ${bytes})`;
  } catch (e) {
    console.error("[admin] upload failed", e);
    return { ok: false, message: "The picture could not be stored." };
  }
  return { ok: true, url: `/uploads/${id}` };
}

export async function setMessageRead(id: string, read: boolean): Promise<void> {
  if (!(await isAdmin()) || !hasDb || !/^\d+$/.test(id)) return;
  await sql()`update messages set read = ${read} where id = ${id}`;
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(id: string): Promise<void> {
  if (!(await isAdmin()) || !hasDb || !/^\d+$/.test(id)) return;
  await sql()`delete from messages where id = ${id}`;
  revalidatePath("/admin", "layout");
}
