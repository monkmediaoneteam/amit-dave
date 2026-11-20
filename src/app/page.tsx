import type { Metadata } from "next";
import Link from "next/link";
import { ArticlePreview } from "@/components/ArticlePreview";
import { ExtIcon } from "@/components/ExtIcon";
import { HeroComposition } from "@/components/HeroComposition";
import { IdentityIndex } from "@/components/IdentityIndex";
import { Marquee } from "@/components/Marquee";
import { NowBefore } from "@/components/NowBefore";
import { ProjectIndex } from "@/components/ProjectIndex";
import { Statement } from "@/components/Statement";
import { articles } from "@/content/articles";
import { identities } from "@/content/identities";
import { initiatives } from "@/content/initiatives";
import { projects } from "@/content/projects";
import { motto, site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Amit Dave",
    locale: "en_IN",
    title: "Amit Dave: one person, many ways of working",
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary_large_image", title: "Amit Dave", description: site.description },
};

export default function Home() {
  return (
    <main id="main">
      <HeroComposition />
      <Marquee items={identities.map((i) => i.title)} />

      <section className="section" data-tone="tint" aria-labelledby="roles-title">
        <div className="wrap">
          <div className="idx-head">
            <h2 id="roles-title" className="h2">
              Five ways of working. <em>One person.</em>
            </h2>
          </div>
          <IdentityIndex items={identities} />
        </div>
      </section>

      <section className="section" aria-labelledby="story-title">
        <div className="wrap g12 story-grid">
          <div className="a">
            <Statement
              as="h2"
              id="story-title"
              className="statement"
              text="I began in Gujarati television newsrooms. Today I lead a school campus and chair a foundation."
            />
          </div>
          <div className="b">
            <NowBefore />
            <Link href="/story" className="text-link">
              Read my story <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {projects.length > 0 ? (
        <section className="section" style={{ paddingTop: 0 }} aria-labelledby="work-title">
          <div className="wrap">
            <h2 id="work-title" className="h2" style={{ marginBottom: "clamp(32px, 5vw, 64px)" }}>
              Selected work
            </h2>
            <ProjectIndex projects={projects} />
          </div>
        </section>
      ) : null}

      <section className="section" data-tone="tint" aria-labelledby="edu-title">
        <div className="wrap g12 edu">
          <div className="edu-lead">
            <h2 id="edu-title" className="h2">
              A <em>burdenless</em> education.
            </h2>
            <p className="lede muted" style={{ marginTop: 28 }}>
              That is my aim: an education that does not weigh learners down, and a system that develops skills.
            </p>
            <Link href="/education-initiatives" className="text-link" style={{ marginTop: 12 }}>
              Education & initiatives <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="edu-list">
            {initiatives.slice(0, 2).map((i) => (
              <article key={i.id} className="inst">
                <span className="role">{i.role}</span>
                <h3 className="h3">{i.name}</h3>
                {i.summary ? <p>{i.summary}</p> : null}
                <a className="ext" href={i.url} target="_blank" rel="noopener noreferrer">
                  {i.host} <ExtIcon />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="motto-title">
        <div className="wrap">
          <h2 id="motto-title" className="motto">
            Whatever happens is <em>for good.</em>
          </h2>
          <ul className="motto-values" aria-label="Values">
            {motto.values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </section>

      {articles.length > 0 ? (
        <section className="section" style={{ paddingTop: 0 }} aria-labelledby="writing-title">
          <div className="wrap">
            <h2 id="writing-title" className="h2" style={{ marginBottom: "clamp(32px, 5vw, 64px)" }}>
              Writing
            </h2>
            <ArticlePreview items={articles.slice(0, 3)} />
          </div>
        </section>
      ) : null}
    </main>
  );
}
