import { Blocks, Building2, GraduationCap, Handshake, Mic, Sprout, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Confirm } from "@/components/Draft";
import { ExtIcon } from "@/components/ExtIcon";
import { AboutSlideshow } from "@/components/AboutSlideshow";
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
  const [{ about, arenas, leading, mission, numbers, strip, values }, { photos }, { portrait, site, topics }] =
    await Promise.all([getDoc("home"), getDoc("photos"), getDoc("site")]);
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
            <AboutSlideshow ratio={photos.about.ratio} />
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
      <section className="lead-section" aria-labelledby="lead-title">
        <div className="wrap lead-wrap">
          <div className="lead-head">
            <p className="stand-eyebrow">
              <span>Leadership Roles</span>
              <span className="stand-eyebrow-rule" aria-hidden="true" />
            </p>
            <h2 id="lead-title" className="stand-h2">
              Leading <em>Today</em>
            </h2>
            <p className="lead-sub">
              Across education and social impact, Amit Dave continues to build institutions that create learning, culture, and opportunity.
            </p>
          </div>
          <div className="lead-stage">
            <ul className="lead-cards">
              {leading
                .filter((c) => c.orgId in orgs && visible(c.status))
                .map((c, idx) => {
                  const org = orgs[c.orgId as OrgId];
                  const Icon = idx === 0 ? Building2 : Users;
                  return (
                    <li key={c.orgId} className="reveal">
                      <article className="lead-card">
                        <div className="lead-logo-row">
                          <OrgLogo org={org} size="lg" />
                        </div>
                        <p className="lead-badge">
                          <Icon size={15} strokeWidth={1.9} aria-hidden="true" />
                          <span>{c.kicker}</span>
                        </p>
                        <h3 className="lead-card-title">{org.name}</h3>
                        <p className="lead-card-body">{c.body}</p>
                        {org.url ? (
                          <a className="lead-cta" href={org.url} target="_blank" rel="noopener noreferrer">
                            <span>{c.link}</span>
                            <span className="lead-cta-disc" aria-hidden="true">
                              →
                            </span>
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        ) : null}
                      </article>
                    </li>
                  );
                })}
            </ul>
          </div>
        </div>
        <div className="lead-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 52" preserveAspectRatio="none" fill="none">
            <path d="M0 24C280 48 540 2 840 16C1120 28 1310 12 1440 4V52H0V24Z" fill="#163d6b" />
            <path d="M0 24C280 48 540 2 840 16C1120 28 1310 12 1440 4" stroke="#f58a1f" strokeWidth="3" />
          </svg>
        </div>
      </section>

      {/* values */}
      <section className="stand-section" aria-labelledby="values-title">
        <div className="wrap stand-wrap">
          <div className="stand-head">
            <div>
              <p className="stand-eyebrow">
                <span>Vision &amp; Values</span>
                <span className="stand-eyebrow-rule" aria-hidden="true" />
              </p>
              <h2 id="values-title" className="stand-h2">
                What He <em>Stands For</em>
              </h2>
              <p className="stand-sub">
                Guiding education, people, and institutions with a commitment to excellence, values, and social impact.
              </p>
            </div>
            <Link href="/story" className="stand-cta">
              <span>Learn More</span>
              <span className="stand-cta-disc" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
          <div className="stand">
            <div className="stand-photo-wrap">
              <div className="stand-photo-card">
                <Photo slot={photos.values} sizes="(min-width: 900px) 44vw, 90vw" />
                <div className="stand-nameplate">
                  <b>{site.name}</b>
                  <small>Campus Director &amp; Chairman</small>
                  <span>Shree Sailaxmi Foundation</span>
                </div>
              </div>
            </div>
            <Stand items={values} />
          </div>
        </div>
        <div className="stand-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 56" preserveAspectRatio="none" fill="none">
            <path d="M0 18C260 -4 520 26 840 38C1120 48 1310 28 1440 8V56H0V18Z" fill="#163d6b" />
            <path d="M0 18C260 -4 520 26 840 38C1120 48 1310 28 1440 8" stroke="#f58a1f" strokeWidth="3" />
          </svg>
        </div>
      </section>

      {/* mission panel */}
      <section className="mission" aria-labelledby="mission-title">
        <div className="wrap mission-grid">
          <div className="mission-main">
            <p className="stand-eyebrow">
              <span className="stand-eyebrow-rule" aria-hidden="true" />
              <span>The Vision of Amit Dave</span>
            </p>
            <h2 id="mission-title" className="mission-lines">
              {mission.lines.map((l, i) => (
                <span key={l} data-accent={i === 1 ? "" : undefined}>
                  {l}
                </span>
              ))}
            </h2>
            <p className="mission-caption">{mission.caption}</p>
          </div>
          <div className="mission-visual">
            <div className="mission-photo-arch">
              <Image
                src="/images/vision-amit.jpg"
                alt="Amit Dave on stage during a cultural programme"
                fill
                sizes="(min-width: 1000px) 48vw, 95vw"
                style={{ objectFit: "cover", objectPosition: "center 20%" }}
              />
            </div>
            <ul className="mission-pillars" aria-label="Core educational pillars">
              <li>
                <GraduationCap size={24} strokeWidth={1.7} className="pillar-navy" aria-hidden="true" />
                <span>Accessible Education</span>
              </li>
              <li>
                <Blocks size={24} strokeWidth={1.7} className="pillar-orange" aria-hidden="true" />
                <span>Skill Development</span>
              </li>
              <li>
                <Users size={24} strokeWidth={1.7} className="pillar-navy" aria-hidden="true" />
                <span>Holistic Growth</span>
              </li>
              <li>
                <Sprout size={24} strokeWidth={1.7} className="pillar-orange" aria-hidden="true" />
                <span>Purpose-Driven</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mission-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 48" preserveAspectRatio="none" fill="none">
            <path d="M0 32C320 4 640 42 980 26C1210 15 1350 8 1440 2V48H0V32Z" fill="#163d6b" />
            <path d="M0 32C320 4 640 42 980 26C1210 15 1350 8 1440 2" stroke="#f58a1f" strokeWidth="3.5" />
          </svg>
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

      {/* <NextChapter /> */}

      {/* enquiry routing */}
      <section className="enquiry-section" aria-labelledby="who-title">
        <div className="enquiry-bg-photo">
          <Image
            src="/images/about-amit-leadership.jpg"
            alt="Amit Dave in a grey bandhgala jacket in front of the Shree Sailaxmi Foundation"
            fill
            sizes="(min-width: 1000px) 42vw, 100vw"
            style={{ objectFit: "contain", objectPosition: "center bottom" }}
          />
        </div>
        <div className="wrap enquiry-grid">
          <div className="enquiry-spacer" aria-hidden="true" />
          <div className="enquiry-main">
            <p className="stand-eyebrow">
              <span className="stand-eyebrow-rule" aria-hidden="true" />
              <span>About the Leadership</span>
            </p>
            <h2 id="who-title" className="enquiry-h2">
              About <em>Amit Dave</em>
            </h2>
            <p className="enquiry-sub">
              Campus Director and Chairman of Shree Sailaxmi Foundation, leading initiatives in education, media, culture and community service.
            </p>
            <ul className="tiles">
              {topics.map((t) => {
                const Icon =
                  t.key === "government"
                    ? GraduationCap
                    : t.key === "media"
                      ? Mic
                      : t.key === "schools"
                        ? Users
                        : Handshake;
                return (
                  <li key={t.key}>
                    <Link href={`/contact?topic=${t.key}`} className="tile">
                      <span className="tile-icon" aria-hidden="true">
                        <Icon size={22} strokeWidth={1.8} />
                      </span>
                      <span className="tile-copy">
                        <h3>{t.title}</h3>
                        <p>{t.line}</p>
                      </span>
                      <span className="tile-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
