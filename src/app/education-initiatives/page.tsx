import type { Metadata } from "next";
import { ExtIcon } from "@/components/ExtIcon";
import { initiatives } from "@/content/initiatives";
import { pageMeta } from "@/content/meta";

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
            A school, a foundation, <em>one aim.</em>
          </h1>
          <p className="lede">
            I lead the campus at Nachiketa Schooling System and chair Shree Sailaxmi Foundation. My aim is a burdenless
            education, and a system that builds skills.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="inst-h">
        <div className="wrap">
          <div className="edu-list" style={{ maxWidth: "48rem" }}>
          <h2 id="inst-h" className="sr-only">
            Institutions
          </h2>
          {initiatives.map((i) => (
            <article key={i.id} id={i.id} className="inst">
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
    </main>
  );
}
