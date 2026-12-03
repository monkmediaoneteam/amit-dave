import { Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { visible } from "@/content/draft";
import { buildNav } from "@/content/site";
import { getDoc } from "@/lib/content";
import { Confirm } from "./Draft";
import { ExtIcon } from "./ExtIcon";

/** Curved navy-and-orange editorial footer with 4 columns and legal bar. */
export async function SiteFooter() {
  const [{ site, socials }, { articles }] = await Promise.all([getDoc("site"), getDoc("writing")]);
  const nav = buildNav(articles.length > 0);
  const shownSocials = socials.filter((s) => visible(s.status));
  const [first, ...rest] = site.name.split(" ");
  return (
    <footer className="foot">
      <div className="foot-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 88" preserveAspectRatio="none" fill="none">
          <path
            d="M0 32C180 -6 380 4 540 38C740 4 1080 78 1440 18V88H0V32Z"
            fill="#143761"
          />
          <path
            d="M0 32C180 -6 380 4 540 38C740 4 1080 78 1440 18"
            stroke="#f58a1f"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="foot-body">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <p className="foot-brand-name">
                {first} <span>{rest.join(" ")}</span>
              </p>
              <span className="foot-rule" aria-hidden="true" />
              <p className="foot-role">Campus Director &amp; Chairman</p>
              <p className="foot-org">Shree Sailaxmi Foundation</p>
            </div>

            <div className="foot-col">
              <h2 className="foot-heading">
                Quick Links
                <span className="foot-rule" aria-hidden="true" />
              </h2>
              <nav className="foot-nav" aria-label="Footer">
                <Link href="/">Home</Link>
                {nav.map((n) => (
                  <Link key={n.href} href={n.href}>
                    {n.short ?? n.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="foot-col">
              <h2 className="foot-heading">
                Connect
                <span className="foot-rule" aria-hidden="true" />
              </h2>
              <ul className="foot-contact">
                <li>
                  <a href={`mailto:${site.email}`}>
                    <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
                    <span>{site.email}</span>
                  </a>
                </li>
                <li>
                  <span className="foot-loc">
                    <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />
                    <span>{site.location}, India</span>
                  </span>
                </li>
              </ul>
              {shownSocials.length > 0 ? (
                <ul className="foot-social" aria-label="Social profiles">
                  {shownSocials.map((s) => {
                    const link = (
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="foot-social-pill">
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

            <div className="foot-crest">
              <svg className="foot-crest-icon" viewBox="0 0 88 52" fill="none" aria-hidden="true">
                <path
                  d="M44 12V4M30 16L25 9M58 16L63 9M20 25L12 22M68 25L76 22"
                  stroke="#ffb066"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M32 28C32 21.4 37.4 16 44 16C50.6 16 56 21.4 56 28"
                  stroke="#f58a1f"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M44 33C36 27 24 27 12 31V44C24 40 36 40 44 46C52 40 64 40 76 44V31C64 27 52 27 44 33Z"
                  stroke="#ffb066"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M44 33V46" stroke="#ffb066" strokeWidth="2" />
              </svg>
              <p className="foot-crest-title">Shree Sailaxmi</p>
              <p className="foot-crest-sub">Foundation</p>
            </div>
          </div>

          <div className="foot-legal">
            <span>© 2026 {site.name}. All Rights Reserved.</span>
            <span className="foot-legal-links">
              <Link href="/story">Story</Link>
              <span aria-hidden="true">|</span>
              <Link href="/education">Education</Link>
              <span aria-hidden="true">|</span>
              <Link href="/contact">Contact</Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
