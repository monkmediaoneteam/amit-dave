import type { Metadata } from "next";
import Link from "next/link";
import { Confirm } from "@/components/Draft";
import { ExtIcon } from "@/components/ExtIcon";
import { Hero } from "@/components/Hero";
import { NextChapter } from "@/components/NextChapter";
import { OrgLogo } from "@/components/OrgLogo";
import { Photo } from "@/components/Photo";
import { Stand } from "@/components/Stand";
import { PressSection, RecognitionSection, TestimonialsSection } from "@/components/Proof";
import { visible } from "@/content/draft";
import { type OrgId, orgs } from "@/content/organisations";
import type { PhotoSlot } from "@/content/photos";
import { getDoc } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getDoc("site");
  return {
  title: { absolute: site.title },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: site.title,
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  };
}

export default async function Home() {
  const [{ about, arenas, leading, mission, numbers, strip, values }, { photos }, { topics }] = await Promise.all([
    getDoc("home"),
    getDoc("photos"),
    getDoc("site"),
  ]);
  const slots: Record<string, PhotoSlot> = photos;
  const shownNumbers = numbers.filter((n) => visible(n.status));

  return (
    <main id="main">
      <Hero />

      {/* institutions strip */}
      <section className="strip" data-tone="wash" aria-labelledby="strip-title">
        <div className="wrap">
          <h2 id="strip-title" className="strip-title">
            {strip.heading}
          </h2>
          <ul className="strip-list">
            {strip.orgs
              .filter((id) => id in orgs)
              .map((id) => (
                <li key={id}>
                  <OrgLogo org={orgs[id as OrgId]} />
                </li>
              ))}
          </ul>
        </div>
      </section>

      {/* about */}
      <section className="section" aria-labelledby="about-title">
        <div className="wrap about">
          <div className="about-text">
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 id="about-title" className="h2">
              {about.heading[0]}
              <em>{about.heading[1]}</em>
            </h2>
            <p>{about.body}</p>
            <Link href="/story" className="btn">
              Read his story
            </Link>
          </div>
          <div className="about-media">
            <Photo slot={photos.about} />
            <div className="about-card">
              <small>His stated purpose</small>
              <b>{mission.lines.join(" ")}</b>
            </div>
          </div>
        </div>
      </section>

      {/* the four arenas */}
      <section className="section" aria-labelledby="arenas-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">His work</p>
              <h2 id="arenas-title" className="h2">
                One life&rsquo;s work, <em>four arenas</em>
              </h2>
            </div>
            <p className="sec-note">{about.note}</p>
          </div>
          <ol className="arenas">
            {arenas.map((c) => (
              <li key={c.n}>
                <Link href={c.href} className="arena">
                  <span className="arena-top">
                    <span className="arena-tag">{c.n}</span>
                    <span className="arena-go" aria-hidden="true">
                      →
                    </span>
                  </span>
                  <h3 className="h3">{c.title}</h3>
                  <p>{c.line}</p>
                  <Photo slot={slots[c.photo] ?? photos.about} sizes="(min-width: 1000px) 22vw, 78vw" />
                </Link>
              </li>
            ))}
          </ol>
          <p className="sec-foot">
            <Link href="/story" className="btn">
              Follow the full journey
            </Link>
          </p>
        </div>
      </section>

      {/* leading today */}
      <section className="section" data-tone="tint" aria-labelledby="lead-title">
        <div className="wrap">
          <p className="eyebrow">Today</p>
          <h2 id="lead-title" className="h2">
            <em>Leading</em> today
          </h2>
          <ul className="lead-cards">
            {leading.filter((c) => c.orgId in orgs && visible(c.status)).map((c) => {
              const org = orgs[c.orgId as OrgId];
              return (
                <li key={c.orgId} className="reveal">
                  <article className="lead-card">
                    <OrgLogo org={org} size="lg" />
                    <p className="eyebrow">{c.kicker}</p>
                    <h3 className="h3">{org.name}</h3>
                    <p>{c.body}</p>
                    {org.url ? (
                      <a className="ext" href={org.url} target="_blank" rel="noopener noreferrer">
                        {c.link} <ExtIcon />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* values */}
      <section className="section" aria-labelledby="values-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="values-title" className="h2">
              What he <em>stands for</em>
            </h2>
            <Link href="/story" className="btn">
              Learn more
            </Link>
          </div>
          <div className="stand">
            <Stand items={values} />
            <Photo slot={photos.values} />
          </div>
        </div>
      </section>

      {/* mission panel */}
      <section className="mission" data-tone="night" aria-label="Mission">
        <div className="wrap">
          <p className="mission-lines">
            {mission.lines.map((l, i) => (
              <span key={l} data-accent={i === 1 ? "" : undefined}>
                {l}
              </span>
            ))}
          </p>
          <p className="mission-caption">{mission.caption}</p>
        </div>
      </section>

      {/* by the numbers: only when at least two figures are publishable */}
      {shownNumbers.length >= 2 ? (
        <section className="section" aria-labelledby="numbers-title">
          <div className="wrap">
            <h2 id="numbers-title" className="eyebrow">
              By the numbers
            </h2>
            <ul className="numbers">
              {shownNumbers.map((n) => {
                const body = (
                  <>
                    <b>{n.figure}</b>
                    <span>{n.label}</span>
                    <small>{n.attribution}</small>
                  </>
                );
                return (
                  <li key={n.figure}>
                    {n.status === "CONFIRM" ? <Confirm note={n.note}>{body}</Confirm> : body}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      {/* proof: each hides itself until it has content */}
      <RecognitionSection />
      <PressSection />
      <TestimonialsSection />

      <NextChapter />

      {/* enquiry routing */}
      <section className="section" aria-labelledby="who-title">
        <div className="wrap">
          <h2 id="who-title" className="h2">
            Write to Amit <em>about</em>
          </h2>
          <ul className="tiles">
            {topics.map((t) => (
              <li key={t.key}>
                <Link href={`/contact?topic=${t.key}`} className="tile">
                  <h3>{t.title}</h3>
                  <p>{t.line}</p>
                  <span className="tile-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
