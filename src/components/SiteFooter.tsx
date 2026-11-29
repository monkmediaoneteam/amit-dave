import Link from "next/link";
import { visible } from "@/content/draft";
import { nav, site, socials } from "@/content/site";
import { Confirm } from "./Draft";
import { ExtIcon } from "./ExtIcon";

/** The footer is the closing call to action: one large address, then the plain facts. */
export function SiteFooter() {
  const shownSocials = socials.filter((s) => visible(s.status));
  return (
    <footer className="foot" data-tone="night">
      <div className="wrap">
        <p className="eyebrow">Write to Amit</p>
        <a className="foot-mail" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <div className="foot-row">
          <nav aria-label="Footer">
            <Link href="/">Home</Link>
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
          {shownSocials.length > 0 ? (
            <ul className="foot-social" aria-label="Social profiles">
              {shownSocials.map((s) => {
                const link = (
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label} <ExtIcon />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                );
                return (
                  <li key={s.href}>
                    {s.status === "CONFIRM" ? (
                      <Confirm inline note={s.note}>
                        {link}
                      </Confirm>
                    ) : (
                      link
                    )}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
        <p className="foot-legal">
          <span>{site.location}</span>
          <span>© 2026 Amit Dave</span>
        </p>
      </div>
    </footer>
  );
}
