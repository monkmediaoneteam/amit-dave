import { GraduationCap, Landmark, Tv } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getDoc } from "@/lib/content";
import { Portrait } from "./Portrait";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const icons = [GraduationCap, Landmark, Tv];

/**
 * The opening screen, after the reference: a photo-led dark hero, a two-line
 * headline, a pill button beside a short line, and a strip along the bottom.
 * The reference fills that strip with statistics; no figures are approved yet,
 * so it carries his three roles instead. With a hero photograph set in
 * photos.ts it runs full-bleed; without one the cutout portrait stands in.
 */
export async function Hero() {
  const [{ hero }, { photos }, { portrait }] = await Promise.all([getDoc("home"), getDoc("photos"), getDoc("site")]);
  const bg = photos.hero;
  return (
    <section className="hero" data-tone="night" data-photo={bg.src ? "" : undefined} aria-labelledby="hero-title">
      {bg.src ? (
        <div className="hero-bg">
          <Image src={bg.src} alt={bg.alt} fill priority sizes="100vw" style={{ objectPosition: bg.position || "center" }} />
        </div>
      ) : null}
      <div className="wrap hero-grid">
        <div className="hero-main">
          <p className="eyebrow rise" style={d(0)}>
            {hero.name} · {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="hero-title rise" style={d(60)}>
            <span className="sr-only">{hero.name}: </span>
            <span>{hero.display.join(" ")}</span>
            <span>
              <em>{hero.close}</em>
            </span>
          </h1>
          <div className="hero-row rise" style={d(180)}>
            <Link href="/story" className="btn">
              Read his story
            </Link>
            <p className="hero-sub">{hero.sub}</p>
          </div>
        </div>
        {bg.src ? null : <Portrait portrait={portrait} />}
      </div>
      <div className="wrap">
        <ul className="hero-roles rise" style={d(280)} aria-label="Roles">
          {hero.roles.map((r, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={r.org}>
                <Icon aria-hidden="true" strokeWidth={1.5} />
                <div>
                  <b>{r.role}</b>
                  <span>{r.org}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
