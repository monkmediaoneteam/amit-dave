import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/AdminNav";
import { docInfo, docKeys } from "@/content/defaults";
import { adminEmail, requireAdmin } from "@/lib/auth";
import { ensureSchema, hasDb, sql } from "@/lib/db";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  let unread = 0;
  if (hasDb) {
    try {
      await ensureSchema();
      [{ n: unread }] = await sql()`select count(*)::int as n from messages where not read`;
    } catch (e) {
      console.error("[admin] unread count failed", e);
    }
  }

  return (
    <div className="ad-shell">
      <header className="ad-top">
        <Link href="/admin" className="ad-brand">
          Amit Dave · Admin
        </Link>
        <div className="ad-top-right">
          <a href="/" target="_blank" rel="noopener noreferrer" className="ad-top-link">
            View site
          </a>
          <span className="ad-user" title="Signed in as">
            {adminEmail()}
          </span>
          <form action={logout}>
            <button type="submit" className="ad-btn" data-quiet="">
              Sign out
            </button>
          </form>
        </div>
      </header>
      <div className="ad-body">
        <AdminNav items={docKeys.map((k) => ({ href: `/admin/edit/${k}`, label: docInfo[k].title }))} unread={unread} />
        <main className="ad-main">
          {hasDb ? null : (
            <p className="ad-warn">
              No database is connected, so nothing can be saved. Add the Neon connection string as{" "}
              <code>DATABASE_URL</code> and redeploy.
            </p>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
