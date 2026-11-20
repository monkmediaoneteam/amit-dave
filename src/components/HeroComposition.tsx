import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Portrait } from "./Portrait";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Entrance is plain CSS (it must not wait for hydration, and CSS stays smooth while the page loads).
 *   name, line 1      0ms    LEAD     mask-up 760ms ease-out
 *   name, line 2     90ms    LEAD     mask-up 760ms ease-out
 *   portrait        250ms    SUPPORT  clip reveal from the ground up, 900ms
 *   intro           380ms    SUPPORT  rise 560ms
 *   links           460ms    SUPPORT  rise 560ms
 */
export function HeroComposition() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1 id="hero-title" className="hero-name">
            <span className="hn">
              <span style={d(0)}>Amit</span>
            </span>
            <span className="hn">
              <span style={d(90)}>
                Dave<em>.</em>
              </span>
            </span>
          </h1>
          <p className="lede" style={d(380)}>
            {site.intro}
          </p>
          <p className="hero-links" style={d(460)}>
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
