import type { Metadata } from "next";
import { ExtIcon } from "@/components/ExtIcon";
import { OrgLogo } from "@/components/OrgLogo";
import { initiatives } from "@/content/initiatives";
import { pageMeta } from "@/content/meta";
import { orgs } from "@/content/organisations";

export const metadata: Metadata = pageMeta({
  title: "Education & Initiatives",
  description:
    "I lead the campus at Nachiketa Schooling System and chair Shree Sailaxmi Foundation, with the aim of a burdenless, skill-based education.",
  path: "/education-initiatives",
});

export default function EducationPage() {
  return (
    <main id="main">
      <section className="ph" data-tone="tint">
        <div className="wrap">
          <p className="eyebrow">Education &amp; Initiatives</p>
          <h1>
            Education <em>without the burden.</em>
          </h1>
          <p className="lede">A school, a foundation and the Scouts. One aim: skills that last.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="inst-h">
        <div className="wrap">
          <h2 id="inst-h" className="sr-only">
            Institutions
          </h2>
          <ul className="cards">
            {initiatives.map((i) => {
              const org = orgs[i.orgId];
              return (
                <li key={i.id} id={i.id}>
                  <article className="card">
                    <OrgLogo org={org} size="lg" />
                    <p className="card-role">{i.role}</p>
                    <h3 className="card-name">{org.name}</h3>
                    {i.summary ? <p className="card-line">{i.summary}</p> : null}
                    {org.url ? (
                      <a className="ext" href={org.url} target="_blank" rel="noopener noreferrer">
                        Visit website <ExtIcon />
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
    </main>
  );
}
