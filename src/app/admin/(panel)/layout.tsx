import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { docInfo, docKeys } from "@/content/defaults";
import { requireAdmin } from "@/lib/auth";
import { hasDb } from "@/lib/db";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="ad-shell">
      <header className="ad-top">
        <Link href="/admin" className="ad-brand">
          Amit Dave · Admin
        </Link>
        <nav aria-label="Admin">
          <Link href="/admin/messages">Messages</Link>
          <a href="/" target="_blank" rel="noopener noreferrer">
            View site
          </a>
          <form action={logout}>
            <button type="submit" className="ad-link">
              Sign out
            </button>
          </form>
        </nav>
      </header>
      <div className="ad-body">
        <nav className="ad-side" aria-label="Sections">
          {docKeys.map((k) => (
            <Link key={k} href={`/admin/edit/${k}`}>
              {docInfo[k].title}
            </Link>
          ))}
        </nav>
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
