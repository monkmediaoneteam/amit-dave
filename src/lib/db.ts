import postgres from "postgres";

/**
 * Postgres (Neon). Set DATABASE_URL to the *pooled* connection string from the
 * Neon dashboard. Without it the site still runs, on the content that ships
 * with the code; the admin panel then reports that it has nowhere to save.
 */
const url = process.env.DATABASE_URL;

export const hasDb = Boolean(url);

type Sql = ReturnType<typeof postgres>;
const g = globalThis as unknown as { __sql?: Sql; __schema?: Promise<void> };

export function sql(): Sql {
  if (!url) throw new Error("DATABASE_URL is not set");
  g.__sql ??= postgres(url, {
    max: 3,
    idle_timeout: 20,
    connect_timeout: 10,
    // Neon's pooled endpoint runs PgBouncer in transaction mode: no prepared statements.
    prepare: false,
    ssl: /@(localhost|127\.0\.0\.1)[:/]/.test(url) ? false : "require",
    onnotice: () => {},
  });
  return g.__sql;
}

/** Creates the tables on first use. The same statements are in db/schema.sql. */
export function ensureSchema(): Promise<void> {
  g.__schema ??= (async () => {
    const q = sql();
    await q`create table if not exists site_content (
      key text primary key,
      data jsonb not null,
      updated_at timestamptz not null default now()
    )`;
    await q`create table if not exists site_images (
      id text primary key,
      mime text not null,
      bytes bytea not null,
      created_at timestamptz not null default now()
    )`;
    await q`create table if not exists messages (
      id bigint generated always as identity primary key,
      created_at timestamptz not null default now(),
      name text not null,
      email text not null,
      org text not null default '',
      topic text not null default '',
      message text not null,
      read boolean not null default false
    )`;
    await q`create table if not exists login_attempts (
      at timestamptz not null default now()
    )`;
  })().catch((e) => {
    g.__schema = undefined;
    throw e;
  });
  return g.__schema;
}
