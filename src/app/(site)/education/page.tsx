import type { Metadata } from "next";
import Link from "next/link";
import { BlockText, Blocks, Confirm } from "@/components/Draft";
import { ExtIcon } from "@/components/ExtIcon";
import { OrgLogo } from "@/components/OrgLogo";
import { PageHead } from "@/components/PageHead";
import { showDraft, visible } from "@/content/draft";
import { defaults } from "@/content/defaults";
import { getDoc } from "@/lib/content";
import { pageMeta } from "@/content/meta";
import { orgs } from "@/content/organisations";

export const metadata: Metadata = pageMeta({
  title: defaults.education.education.title,
  description:
    "Campus Director of Nachiketa Schooling System, Rajkot, a school built on curiosity, roots and skills.",
  path: "/education",
});

export default async function EducationPage() {
  const { cta, education, nachiketaBody, nachiketaFacts, principles, problem, widerNetwork } =
    await getDoc("education");
  const facts = nachiketaFacts.filter((f) => visible(f.status));
  const tiles = principles.filter((p) => visible(p.status));
  const org = orgs.nachiketa;

  return (
    <main id="main">
      <PageHead eyebrow="The Campus" title={education.title} standfirst={education.standfirst} />

      <section className="section" aria-labelledby="problem-title">
        <div className="wrap split">
          <h2 id="problem-title" className="h2">
            The problem he is solving
          </h2>
          <div className="prose prose-lead">
            <Blocks blocks={problem} />
          </div>
        </div>
      </section>

      <section className="section" data-tone="tint" aria-labelledby="nachiketa-title">
        <div className="wrap split">
          <div>
            <OrgLogo org={org} size="lg" />
            <h2 id="nachiketa-title" className="h2 split-title">
              {org.name}
            </h2>
            <a className="ext" href={org.url} target="_blank" rel="noopener noreferrer">
              Visit Nachiketa <ExtIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div>
            <dl className="facts">
              {facts.map((f) => (
                <div key={f.label} data-confirm={f.status === "CONFIRM" ? "" : undefined}>
                  <dt>{f.label}</dt>
                  <dd>
                    {f.value}
                    {showDraft && f.note ? <small className="confirm-note">{f.note}</small> : null}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="prose facts-body">
              <Blocks blocks={nachiketaBody} />
            </div>
          </div>
        </div>
      </section>

      {/* principles: CONFIRM, so draft only until Nachiketa's actual programmes are supplied */}
      {tiles.length > 0 ? (
        <section className="section" aria-labelledby="principles-title">
          <div className="wrap">
            <Confirm note="All four tiles need confirming with Amit / Nachiketa. Specific pedagogy must not be implied unless true.">
              <h2 id="principles-title" className="h2">
                Principles in practice
              </h2>
              <ul className="values" data-cols="4">
                {tiles.map((p) => (
                  <li key={p.title}>
                    <h3>{p.title}</h3>
                    <p>{p.line}</p>
                  </li>
                ))}
              </ul>
            </Confirm>
          </div>
        </section>
      ) : null}

      {visible(widerNetwork.status) ? (
        <section className="section" aria-labelledby="network-title">
          <div className="wrap split">
            <h2 id="network-title" className="h2">
              Wider network
            </h2>
            <div className="prose">
              <BlockText block={widerNetwork} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="section" aria-labelledby="edu-cta">
        <div className="wrap cta">
          <h2 id="edu-cta" className="h2">
            {cta.heading}
          </h2>
          <p className="lede">{cta.body}</p>
          <Link href={cta.href} className="btn">
            {cta.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
