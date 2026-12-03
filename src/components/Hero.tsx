import { ArrowRight, BookOpen, GraduationCap, Landmark, Tv } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getDoc } from "@/lib/content";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const icons = [GraduationCap, Landmark, Tv];

/**
 * Editorial split hero + standalone centered roles band below.
 */
export async function Hero() {
  const [{ hero }] = await Promise.all([getDoc("home")]);
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-photo-left" aria-hidden="true">
          <Image
            src="/images/hero-amit-desk.jpg"
            alt="Amit Dave writing at his desk in his study"
            fill
            priority
            sizes="(min-width: 1000px) 46vw, 100vw"
            style={{ objectFit: "cover", objectPosition: "center 18%" }}
          />
        </div>

        <div className="wrap hero-grid">
          <div className="hero-spacer" aria-hidden="true" />
          <div className="hero-main">
            <div className="hero-eyebrow-stack rise" style={d(0)}>
              <p className="hero-eyebrow">
                <span className="hero-eyebrow-rule" aria-hidden="true" />
                <strong>{hero.name}</strong>
              </p>
              <p className="hero-eyebrow-sub">
                Campus Director &amp; Chairman · Shree Sailaxmi Foundation
              </p>
            </div>

            <h1 id="hero-title" className="hero-title rise" style={d(60)}>
              <span className="sr-only">{hero.name}: </span>
              <span>{hero.display.slice(0, 2).join(" ")}</span>
              <span>
                {hero.display.slice(2).join(" ")}{" "}
                <em className="hero-em">
                  {hero.close}
                  <svg className="hero-swash" viewBox="0 0 220 14" fill="none" aria-hidden="true">
                    <path
                      d="M3 10.5C68 3.2 146 2.5 217 8.5"
                      stroke="#f58a1f"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </em>
              </span>
            </h1>

            <p className="hero-sub rise" style={d(120)}>
              {hero.sub}
            </p>

            <div className="hero-actions rise" style={d(180)}>
              <Link href="/story" className="hero-btn-primary">
                <span>Read his story</span>
                <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link href="/education" className="hero-btn-secondary">
                <BookOpen size={17} strokeWidth={1.8} aria-hidden="true" />
                <span>Explore education</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="roles-band" aria-label="Roles">
        <div className="wrap roles-band-wrap">
          <ul className="hero-roles rise" style={d(260)}>
            {hero.roles.map((r, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={r.org}>
                  <span className="hero-role-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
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
    </>
  );
}
