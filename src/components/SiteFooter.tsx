import Link from "next/link";
import { visible } from "@/content/draft";
import { buildNav } from "@/content/site";
import { getDoc } from "@/lib/content";
import { Confirm } from "./Draft";
import { ExtIcon } from "./ExtIcon";

/** After the reference: links and the email pill, the name at full width, then the small print. */
export async function SiteFooter() {
  const [{ site, socials }, { articles }] = await Promise.all([getDoc("site"), getDoc("writing")]);
  const nav = buildNav(articles.length > 0);
  const shownSocials = socials.filter((s) => visible(s.status));
  const [first, ...rest] = site.name.split(" ");
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-row">
          <nav aria-label="Footer">
            <Link href="/">Home</Link>
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.short ?? n.label}
              </Link>
            ))}
          </nav>
          <a className="foot-mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        <p className="foot-name" aria-hidden="true">
          {first} <span>{rest.join(" ")}</span>
        </p>
        <div className="foot-legal">
          <span>© 2026 {site.name}</span>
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
          <span>{site.location}</span>
        </div>
      </div>
    </footer>
  );
}
