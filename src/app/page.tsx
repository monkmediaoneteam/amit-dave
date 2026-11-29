import type { Metadata } from "next";
import Link from "next/link";
import { Confirm } from "@/components/Draft";
import { ExtIcon } from "@/components/ExtIcon";
import { Hero } from "@/components/Hero";
import { NextChapter } from "@/components/NextChapter";
import { OrgLogo } from "@/components/OrgLogo";
import { PressSection, RecognitionSection, TestimonialsSection } from "@/components/Proof";
import { visible } from "@/content/draft";
import { chapters, leading, mission, numbers, strip, values } from "@/content/home";
import { orgs } from "@/content/organisations";
import { site, topics } from "@/content/site";

export const metadata: Metadata = {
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

export default function Home() {
  const shownNumbers = numbers.filter((n) => visible(n.status));

  return (
    <main id="main">
      <Hero />

      {/* institutions strip */}
      <section className="strip" aria-labelledby="strip-title">
        <div className="wrap">
          <h2 id="strip-title" className="eyebrow">
            {strip.heading}
          </h2>
          <ul className="strip-list">
            {strip.orgs.map((id) => (
              <li key={id}>
                <OrgLogo org={orgs[id]} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* leading today */}
      <section className="section" data-tone="tint" aria-labelledby="lead-title">
        <div className="wrap">
          <h2 id="lead-title" className="h2">
            Leading today
          </h2>
          <ul className="lead-cards">
            {leading.map((c) => {
              const org = orgs[c.orgId];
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

      {/* journey teaser */}
      <section className="section" aria-labelledby="journey-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="journey-title" className="h2">
              One life&rsquo;s work, in three chapters
            </h2>
            <Link href="/story" className="text-link">
              Follow the full journey <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ol className="chapters">
            {chapters.map((c) => (
              <li key={c.n} className="reveal">
                <Link href={c.href} className="chapter">
                  <span className="chapter-n" aria-hidden="true">
                    {c.n}
                  </span>
                  <h3 className="h3">{c.title}</h3>
                  <p>{c.line}</p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* mission band */}
      <section className="mission" data-tone="night" aria-label="Mission">
        <div className="wrap">
          <p className="mission-lines reveal">
            {mission.lines.map((l, i) => (
              <span key={l} data-accent={i === 1 ? "" : undefined}>
                {l}
              </span>
            ))}
          </p>
          <p className="mission-caption">{mission.caption}</p>
        </div>
      </section>

      {/* values */}
      <section className="section" aria-labelledby="values-title">
        <div className="wrap">
          <h2 id="values-title" className="eyebrow">
            What he stands for
          </h2>
          <ul className="values">
            {values.map((v) => (
              <li key={v.title} className="reveal">
                <h3>{v.title}</h3>
                <p>{v.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* proof: each hides itself until it has content */}
      <RecognitionSection />
      <PressSection />
      <TestimonialsSection />

      <NextChapter />

      {/* enquiry routing */}
      <section className="section" aria-labelledby="who-title">
        <div className="wrap">
          <h2 id="who-title" className="h2">
            Write to Amit about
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
