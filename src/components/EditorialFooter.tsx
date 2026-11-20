import Link from "next/link";
import { site } from "@/content/site";

/** The footer is the call to action: one big address, a plain row of links, nothing else. */
export function EditorialFooter() {
  return (
    <footer className="foot" data-tone="night">
      <div className="wrap">
        <p className="foot-kicker">Write to me</p>
        <a className="foot-mail" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <div className="foot-row">
          <nav aria-label="Footer">
            {site.nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
          <p>
            © {new Date().getFullYear()} Amit Dave · {site.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
