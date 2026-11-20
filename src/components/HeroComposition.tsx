import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Portrait } from "./Portrait";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Portrait on the left, full figure, standing on the section below. Text on the right.
 * Entrance is plain CSS (it must not wait for hydration).
 *   name lines   0 / 90ms   LEAD     mask-up 760ms ease-out
 *   portrait     250ms      SUPPORT  clip reveal from the ground up, 900ms
 *   words        380ms      SUPPORT  rise 560ms
 *   intro        450ms      SUPPORT  rise 560ms
 *   links        520ms      SUPPORT  rise 560ms
 * Nothing is laid over the photograph and nothing sits behind it.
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
          <ul className="hero-words" style={d(380)} aria-label={site.descriptor}>
            <li>Journalism.</li>
            <li>Storytelling.</li>
            <li>Education.</li>
            <li>Beyond.</li>
          </ul>
          <p className="lede" style={d(450)}>
            {site.intro}
          </p>
          <p className="hero-links" style={d(520)}>
            <Link href="/story" className="btn">
              My story
            </Link>
            <Link href="/contact" className="text-link">
              Write to me <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
