import type { Metadata } from "next";
import Link from "next/link";
import { BlockText, Blocks, Confirm } from "@/components/Draft";
import { ExtIcon } from "@/components/ExtIcon";
import { OrgLogo } from "@/components/OrgLogo";
import { PageHead } from "@/components/PageHead";
import { visible } from "@/content/draft";
import { defaults } from "@/content/defaults";
import { getDoc } from "@/lib/content";
import { pageMeta } from "@/content/meta";
import { orgs } from "@/content/organisations";

export const metadata: Metadata = pageMeta({
  title: defaults.culture.culture.title,
  description:
    "Chairman of the Shree Sailaxmi Foundation, preserving Gujarat’s language, folk arts and stories.",
  path: "/culture",
});

export default async function CulturePage() {
  const { culture, foundationIntro, missionLines, pastEvents, philosophy, programmes, reach, scouts, technology } =
    await getDoc("culture");
  const figures = reach.filter((r) => visible(r.status));
  const foundation = orgs.sailaxmi;

  return (
    <main id="main">
      <PageHead eyebrow="The Culture · The Service" title={culture.title} standfirst={culture.standfirst} />

      <section className="section" aria-labelledby="foundation-title">
        <div className="wrap split">
          <div>
            <OrgLogo org={foundation} size="lg" />
            <p className="eyebrow split-kicker">Chairman</p>
            <h2 id="foundation-title" className="h2">
              {foundation.name}
            </h2>
            <a className="ext" href={foundation.url} target="_blank" rel="noopener noreferrer">
              Visit the foundation <ExtIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="prose prose-lead">
            <Blocks blocks={foundationIntro} />
            <p>The foundation&rsquo;s philosophy fits in four words.</p>
          </div>
        </div>
      </section>

      <section className="mission" data-tone="night" aria-label="The foundation's philosophy">
        <div className="wrap">
          <p className="mission-lines reveal" data-layout="row">
            {philosophy.map((w, i) => (
              <span key={w} data-accent={i === philosophy.length - 1 ? "" : undefined}>
                {w}
              </span>
            ))}
          </p>
          <p className="mission-caption">The philosophy of the Shree Sailaxmi Foundation</p>
        </div>
      </section>

      <section className="section" aria-labelledby="mission-title">
        <div className="wrap split">
          <h2 id="mission-title" className="h2">
            The foundation&rsquo;s mission
          </h2>
          <div>
            <ul className="points points-lg">
              {missionLines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            {figures.length > 0 ? (
              <Confirm note="Self-reported on sailaxmifoundation.com. Publish only with Amit's approval, always attributed to the foundation.">
                <ul className="numbers" data-cols="3">
                  {figures.map((f) => (
                    <li key={f.figure}>
                      <b>{f.figure}</b>
                      <span>{f.label}</span>
                      <small>Shree Sailaxmi Foundation</small>
                    </li>
                  ))}
                </ul>
              </Confirm>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section" data-tone="tint" aria-labelledby="programmes-title">
        <div className="wrap">
          <h2 id="programmes-title" className="h2">
            Programmes of the foundation
          </h2>
          <div className="programmes">
            {programmes.map((g) => (
              <section key={g.group} aria-label={g.group}>
                <h3 className="eyebrow">{g.group}</h3>
                <ul>
                  {g.items.map((p) => (
                    <li key={p.name} className="programme reveal">
                      <h4 lang="gu-Latn">{p.name}</h4>
                      {p.glossStatus === "CONFIRM" ? (
                        <Confirm inline note="Confirm this gloss.">
                          {p.gloss}
                        </Confirm>
                      ) : (
                        <p>{p.gloss}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="past">
            <h3 className="eyebrow">Past events</h3>
            <ul>
              {pastEvents.map((e) => (
                <li key={e.name}>
                  <b>{e.name}</b>
                  {e.gloss ? <span> ({e.gloss})</span> : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="scouts-title">
        <div className="wrap split">
          <div>
            <OrgLogo org={orgs.scouts} size="lg" />
            <p className="eyebrow split-kicker">
              {scouts.role}
              {visible(scouts.years.status) ? (
                <>
                  {" · "}
                  <Confirm inline note={scouts.years.note}>
                    {scouts.years.text}
                  </Confirm>
                </>
              ) : null}
            </p>
            <h2 id="scouts-title" className="h2">
              {scouts.heading}
            </h2>
          </div>
          <div className="prose prose-lead">
            <Blocks blocks={scouts.blocks} />
          </div>
        </div>
      </section>

      {visible(technology.block.status) ? (
        <section className="section" aria-labelledby="tech-title">
          <div className="wrap split">
            <h2 id="tech-title" className="h2">
              {technology.heading}
            </h2>
            <div className="prose">
              <BlockText block={technology.block} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="section" data-tone="tint" aria-labelledby="culture-cta">
        <div className="wrap cta">
          <h2 id="culture-cta" className="h2">
            Cultural programmes and partnerships
          </h2>
          <p className="lede">Cultural programmes, content, shows and creative partnerships.</p>
          <Link href="/contact?topic=collaborations" className="btn">
            Write to Amit
          </Link>
        </div>
      </section>
    </main>
  );
}
