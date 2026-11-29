import Link from "next/link";
import { docInfo, docKeys } from "@/content/defaults";
import { requireAdmin } from "@/lib/auth";
import { ensureSchema, hasDb, sql } from "@/lib/db";

export default async function AdminHome() {
  await requireAdmin();

  let edited: Record<string, Date> = {};
  let unread = 0;
  let dbError = false;
  if (hasDb) {
    try {
      await ensureSchema();
      const [rows, [{ n }]] = await Promise.all([
        sql()`select key, updated_at from site_content`,
        sql()`select count(*)::int as n from messages where not read`,
      ]);
      edited = Object.fromEntries(rows.map((r) => [r.key as string, r.updated_at as Date]));
      unread = n;
    } catch (e) {
      console.error("[admin] dashboard query failed", e);
      dbError = true;
    }
  }

  return (
    <>
      <h1>Website content</h1>
      <p className="ad-lede">
        Choose a section to edit. Saving updates the live site straight away. Anything marked CONFIRM stays hidden on
        the live site until its status is changed.
      </p>
      {dbError ? <p className="ad-warn">The database could not be reached. Check the DATABASE_URL setting.</p> : null}
      <ul className="ad-rows">
        {docKeys.map((k) => (
          <li key={k}>
            <Link href={`/admin/edit/${k}`}>
              <div>
                <b>{docInfo[k].title}</b>
                <span>{docInfo[k].about}</span>
              </div>
              <small>
                {edited[k]
                  ? `Edited ${edited[k].toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}`
                  : "Original content"}
              </small>
            </Link>
          </li>
        ))}
        <li>
          <Link href="/admin/messages">
            <b>Messages</b>
            <span>Enquiries sent through the contact form.</span>
            <small>{unread > 0 ? `${unread} unread` : "No unread messages"}</small>
          </Link>
        </li>
      </ul>
    </>
  );
}
