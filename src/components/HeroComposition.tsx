import Link from "next/link";
import type { CSSProperties } from "react";
import { orgs } from "@/content/organisations";
import { site } from "@/content/site";
import { OrgLogo } from "./OrgLogo";
import { Portrait } from "./Portrait";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Who, what, proof, in one screen: name, the three things he is (current roles
 * first), one line of purpose, and the logos of the five places behind it.
 * Entrance is plain CSS so it never waits for hydration.
 */
export function HeroComposition() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap g12 hero-grid">
        <div className="hero-main">
          <p className="hero-meta eyebrow">{site.location}</p>
          <h1 id="hero-title" className="hero-name">
            <span className="hn">
              <span style={d(0)}>Amit</span>
            </span>{" "}
            <span className="hn">
              <span style={d(90)}>
                Dave<em>.</em>
              </span>
            </span>
          </h1>
          <ul className="hero-role" style={d(300)}>
            <li>Campus Director</li>
            <li>Foundation Chairman</li>
            <li>Former TV news producer</li>
          </ul>
          <p className="lede" style={d(380)}>
            {site.intro}
          </p>
          <p className="hero-links" style={d(450)}>
            <Link href="/contact" className="btn">
              Get in touch
            </Link>
            <Link href="#journey" className="text-link">
              My journey <span aria-hidden="true">↓</span>
            </Link>
          </p>
          <div className="hero-logos" style={d(520)}>
            <p className="eyebrow">Where I lead and have worked</p>
            <ul>
              {Object.values(orgs).map((o) => (
                <li key={o.id}>
                  <OrgLogo org={o} size="sm" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
