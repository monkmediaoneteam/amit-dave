import Link from "next/link";
import type { CSSProperties } from "react";
import { hero } from "@/content/home";
import { Portrait } from "./Portrait";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * The opening screen: the name at monument scale, the brand line, the three
 * roles, and the portrait standing on the bottom edge. Nothing overlaps the
 * photograph. The entrance is plain CSS so it never waits for hydration.
 */
export function Hero() {
  return (
    <section className="hero" data-tone="night" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-main">
          <p className="eyebrow rise" style={d(0)}>
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="hero-name rise" style={d(60)}>
            {hero.name}
          </h1>
          <p className="hero-display rise" style={d(160)}>
            {hero.display.map((w) => (
              <span key={w}>
                {w.slice(0, -1)}
                <em>.</em>{" "}
              </span>
            ))}
          </p>
          <p className="hero-sub rise" style={d(240)}>
            {hero.sub}
          </p>
          <p className="hero-links rise" style={d(320)}>
            <Link href="/story" className="btn">
              Read his story
            </Link>
            <Link href="/contact" className="btn" data-variant="ghost">
              Write to Amit
            </Link>
          </p>
          <ul className="hero-roles rise" style={d(420)} aria-label="Roles">
            {hero.roles.map((r) => (
              <li key={r.org}>
                <b>{r.role}</b>
                <span>{r.org}</span>
              </li>
            ))}
          </ul>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
