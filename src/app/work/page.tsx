import type { Metadata } from "next";
import { ExtIcon } from "@/components/ExtIcon";
import { OrgLogo } from "@/components/OrgLogo";
import { ProjectIndex } from "@/components/ProjectIndex";
import { pageMeta } from "@/content/meta";
import { orgs } from "@/content/organisations";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";

export const metadata: Metadata = pageMeta({
  title: "Work",
  description: "The positions I hold and have held across a school, a foundation, public service and television news.",
  path: "/work",
});

export default function WorkPage() {
  const groups = [
    { title: "Now", list: roles.filter((r) => r.state === "current") },
    { title: "Before", list: roles.filter((r) => r.state === "past" || !r.state) },
  ];

  return (
    <main id="main">
      <section className="ph" data-tone="tint">
        <div className="wrap">
          <p className="eyebrow">Work</p>
          <h1>
            Where I lead, <em>and have led.</em>
          </h1>
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.title} className="section" style={{ paddingBlock: "calc(var(--section) * 0.6)" }} aria-labelledby={`g-${g.title}`}>
          <div className="wrap">
            <h2 id={`g-${g.title}`} className="h3 sec-sub">
              {g.title}
            </h2>
            <ul className="cards">
              {g.list.map((r) => {
                const org = orgs[r.orgId];
                return (
                  <li key={r.id}>
                    <article className="card">
                      <OrgLogo org={org} size="lg" />
                      <p className="card-role">{r.title}</p>
                      <h3 className="card-name">{org.name}</h3>
                      {"url" in org && org.url ? (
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
      ))}

      {projects.length > 0 ? (
        <section className="section" data-tone="tint" aria-labelledby="projects-h">
          <div className="wrap">
            <h2 id="projects-h" className="h2 sec-title">
              Projects
            </h2>
            <ProjectIndex projects={projects} />
          </div>
        </section>
      ) : null}
    </main>
  );
}
