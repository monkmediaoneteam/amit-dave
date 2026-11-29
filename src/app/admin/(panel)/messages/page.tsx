import type { Metadata } from "next";
import { deleteMessage, setMessageRead } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { ensureSchema, hasDb, sql } from "@/lib/db";

export const metadata: Metadata = { title: "Messages" };

type Row = { id: string; created_at: Date; name: string; email: string; org: string; topic: string; message: string; read: boolean };

export default async function MessagesPage() {
  await requireAdmin();
  let rows: Row[] = [];
  let failed = false;
  if (hasDb) {
    try {
      await ensureSchema();
      rows = await sql()<Row[]>`select id::text, created_at, name, email, org, topic, message, read
        from messages order by created_at desc limit 200`;
    } catch (e) {
      console.error("[admin] messages query failed", e);
      failed = true;
    }
  }

  return (
    <>
      <h1>Messages</h1>
      <p className="ad-lede">Enquiries sent through the contact form, newest first.</p>
      {failed ? <p className="ad-warn">The database could not be reached.</p> : null}
      {rows.length === 0 && !failed ? <p>No messages yet.</p> : null}
      <ul className="ad-messages">
        {rows.map((m) => (
          <li key={m.id}>
            <header>
              <b>
                {m.read ? null : <i className="ad-dot" role="img" aria-label="Unread" />}
                {m.name}
              </b>
              <a href={`mailto:${m.email}`}>{m.email}</a>
              {m.org ? <span>{m.org}</span> : null}
              <time dateTime={m.created_at.toISOString()}>
                {m.created_at.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}
              </time>
            </header>
            {m.topic ? <p className="ad-topic">{m.topic}</p> : null}
            <p className="ad-message">{m.message}</p>
            <footer>
              <form action={setMessageRead.bind(null, m.id, !m.read)}>
                <button type="submit" className="ad-link">
                  {m.read ? "Mark as unread" : "Mark as read"}
                </button>
              </form>
              <form action={deleteMessage.bind(null, m.id)}>
                <button type="submit" className="ad-link" data-danger="">
                  Delete
                </button>
              </form>
            </footer>
          </li>
        ))}
      </ul>
    </>
  );
}
