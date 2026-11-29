import { cache } from "react";
import { type DocKey, type Docs, defaults, templates } from "@/content/defaults";
import { ensureSchema, hasDb, sql } from "./db";
import { conform, schemaOf } from "./schema";

export const schemaFor = (key: DocKey) => schemaOf(defaults[key], key, templates);

const load = cache(async (key: DocKey): Promise<unknown> => {
  if (!hasDb) return defaults[key];
  try {
    await ensureSchema();
    const rows = await sql()`select data from site_content where key = ${key}`;
    if (rows.length === 0) return defaults[key];
    return conform(schemaFor(key), rows[0].data, defaults[key]);
  } catch (e) {
    // A database problem must never take the public site down: fall back to the shipped content.
    console.error(`[content] could not load "${key}" from the database; using defaults.`, e);
    return defaults[key];
  }
});

/**
 * One content document: the copy saved from the admin panel if there is one,
 * otherwise the default from src/content. Public pages are prerendered and
 * refreshed when a document is saved (see saveDoc in src/app/admin/actions.ts).
 */
export async function getDoc<K extends DocKey>(key: K): Promise<Docs[K]> {
  return (await load(key)) as Docs[K];
}
