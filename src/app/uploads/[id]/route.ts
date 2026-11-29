import { ensureSchema, hasDb, sql } from "@/lib/db";

/** Serves a picture uploaded from the admin panel. Ids are random and never reused, so responses cache forever. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!hasDb || !/^[0-9a-f-]{36}$/.test(id)) return new Response("Not found", { status: 404 });
  try {
    await ensureSchema();
    const rows = await sql()`select mime, bytes from site_images where id = ${id}`;
    if (rows.length === 0) return new Response("Not found", { status: 404 });
    return new Response(new Uint8Array(rows[0].bytes as Buffer), {
      headers: {
        "Content-Type": rows[0].mime as string,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (e) {
    console.error("[uploads] read failed", e);
    return new Response("Unavailable", { status: 503 });
  }
}
