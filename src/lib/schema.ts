/**
 * A small structural schema derived from the default content. It does two jobs:
 *   1. `conform` forces anything read from the database into the shape the
 *      pages expect, so a bad or outdated row can never crash a page.
 *   2. The admin editor uses it to know which fields exist and what a new list
 *      entry looks like.
 * Runs on both server and client; no dependencies.
 */

export const STATUSES = ["VERIFIED", "CLIENT", "CONFIRM"] as const;

export type Schema =
  | { t: "string"; options?: readonly string[] }
  | { t: "boolean" }
  | { t: "number" }
  | { t: "array"; el: Schema | null }
  | { t: "object"; keys: Record<string, Schema> };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Fields whose name ends in "status" are one of the three status tags. */
const stringSchema = (key: string, value: string): Schema =>
  /status$/i.test(key)
    ? { t: "string", options: STATUSES }
    : key === "type" && (value === "article" || value === "video")
      ? { t: "string", options: ["article", "video"] }
      : key === "language"
        ? { t: "string", options: ["Gujarati", "English", "Hindi"] }
        : { t: "string" };

function merge(a: Schema | null, b: Schema | null): Schema | null {
  if (!a) return b;
  if (!b) return a;
  if (a.t === "object" && b.t === "object") {
    const keys: Record<string, Schema> = { ...a.keys };
    for (const [k, v] of Object.entries(b.keys)) keys[k] = merge(keys[k] ?? null, v) as Schema;
    return { t: "object", keys };
  }
  if (a.t === "array" && b.t === "array") return { t: "array", el: merge(a.el, b.el) };
  return a;
}

export function schemaOf(value: unknown, path: string, templates: Record<string, unknown>, key = ""): Schema {
  if (typeof value === "string") return stringSchema(key, value);
  if (typeof value === "boolean") return { t: "boolean" };
  if (typeof value === "number") return { t: "number" };
  if (Array.isArray(value)) {
    let el: Schema | null = null;
    for (const v of value) el = merge(el, schemaOf(v, path, templates, key));
    if (path in templates) el = merge(el, schemaOf(templates[path], path, templates, key));
    return { t: "array", el };
  }
  if (isObj(value)) {
    const keys: Record<string, Schema> = {};
    for (const [k, v] of Object.entries(value)) keys[k] = schemaOf(v, `${path}.${k}`, templates, k);
    // A content block (text + status) can always carry a note and a production fallback.
    if (keys.text && keys.status) {
      keys.note ??= { t: "string" };
      keys.fallback ??= { t: "string" };
    }
    return { t: "object", keys };
  }
  return { t: "string" };
}

/** An empty value of this shape. New list entries start as CONFIRM so nothing unreviewed reaches the live site. */
export function blank(s: Schema): unknown {
  switch (s.t) {
    case "string":
      return s.options ? (s.options === STATUSES ? "CONFIRM" : s.options[0]) : "";
    case "boolean":
      return false;
    case "number":
      return 0;
    case "array":
      return [];
    case "object":
      return Object.fromEntries(Object.entries(s.keys).map(([k, v]) => [k, blank(v)]));
  }
}

/** `value` forced into the shape of `s`; anything missing or of the wrong type comes from `fallback`. */
export function conform(s: Schema, value: unknown, fallback: unknown): unknown {
  switch (s.t) {
    case "string": {
      if (typeof value !== "string") return typeof fallback === "string" ? fallback : blank(s);
      if (s.options && !s.options.includes(value)) return typeof fallback === "string" ? fallback : blank(s);
      return value.slice(0, 20000);
    }
    case "boolean":
      return typeof value === "boolean" ? value : typeof fallback === "boolean" ? fallback : false;
    case "number":
      return typeof value === "number" && Number.isFinite(value) ? value : typeof fallback === "number" ? fallback : 0;
    case "array": {
      if (!Array.isArray(value)) return Array.isArray(fallback) ? fallback : [];
      const el = s.el;
      if (!el) return [];
      return value.slice(0, 200).map((v) => conform(el, v, blank(el)));
    }
    case "object": {
      const v = isObj(value) ? value : {};
      const f = isObj(fallback) ? fallback : {};
      return Object.fromEntries(
        Object.entries(s.keys).map(([k, ks]) => [k, conform(ks, v[k], k in f ? f[k] : blank(ks))]),
      );
    }
  }
}
