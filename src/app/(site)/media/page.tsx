import type { Metadata } from "next";
import Link from "next/link";
import { BlockText, Blocks, Confirm } from "@/components/Draft";
import { ExtIcon } from "@/components/ExtIcon";
import { PageHead } from "@/components/PageHead";
import { visible } from "@/content/draft";
import { defaults } from "@/content/defaults";
import { getDoc } from "@/lib/content";
import { pageMeta } from "@/content/meta";

export const metadata: Metadata = pageMeta({
  title: defaults.media.media.title,
  description:
    "Bulletin producer at ETV Gujarati News, Senior Producer at TV9 Gujarati: Amit Dave’s newsroom years.",
  path: "/media",
});

export default async function MediaPage() {
  const { creed, intro, media, mediaWork, roleCards } = await getDoc("media");
  const cards = roleCards.filter((c) => visible(c.status));
  const works = mediaWork.filter((w) => visible(w.status));

  return (
    <main id="main">
      <PageHead eyebrow="The Newsroom" title={media.title} standfirst={media.standfirst} />

      <section className="section" aria-label="Introduction">
        <div className="wrap">
          <div className="prose prose-lead">
            <Blocks blocks={intro} />
          </div>
        </div>
      </section>

      <section className="section" data-tone="tint" aria-labelledby="roles-title">
        <div className="wrap">
          <h2 id="roles-title" className="h2">
            In the newsroom
          </h2>
          <ul className="role-cards">
            {cards.map((c) => {
              const card = (
                <article className="role-card">
                  <p className="eyebrow">{c.org}</p>
                  <h3 className="h3">{c.title}</h3>
                  <ul className="points">
                    {c.points.map((p, i) => (
                      <BlockText key={i} block={p} as="li" />
                    ))}
                  </ul>
                </article>
              );
              return (
                <li key={c.title} className="reveal">
                  {c.status === "CONFIRM" ? <Confirm note={c.note}>{card}</Confirm> : card}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* selected work: hidden until the typed list arrives */}
      {works.length > 0 ? (
        <section className="section" aria-labelledby="work-title">
          <div className="wrap">
            <h2 id="work-title" className="h2">
              Selected work
            </h2>
            <ul className="works">
              {works.map((w) => (
                <li key={`${w.title}-${w.year}`} data-confirm={w.status === "CONFIRM" ? "" : undefined}>
                  <article className="work">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {w.image ? <img src={w.image} alt="" loading="lazy" /> : null}
                    <p className="eyebrow">
                      {w.channel} · {w.year}
                    </p>
                    <h3 className="h3">{w.title}</h3>
                    <p className="work-role">{w.role}</p>
                    <p>{w.summary}</p>
                    {w.link ? (
                      <a className="ext" href={w.link} target="_blank" rel="noopener noreferrer">
                        Watch <ExtIcon />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="mission" data-tone="night" aria-label="Values">
        <div className="wrap">
          <p className="mission-lines reveal" data-size="sm">
            {creed.lines.map((l, i) => (
              <span key={l} data-accent={i === creed.lines.length - 1 ? "" : undefined}>
                {l}
              </span>
            ))}
          </p>
          <p className="mission-caption">{creed.attribution}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="media-cta">
        <div className="wrap cta">
          <h2 id="media-cta" className="h2">
            Editors and producers
          </h2>
          <p className="lede">Interviews, commentary on education and Gujarati media, editorial consulting.</p>
          <Link href="/contact?topic=media" className="btn">
            Write to Amit
          </Link>
        </div>
      </section>
    </main>
  );
}
