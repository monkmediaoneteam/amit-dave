import type { Metadata } from "next";
import { ProjectIndex } from "@/components/ProjectIndex";
import { pageMeta } from "@/content/meta";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";

export const metadata: Metadata = pageMeta({
  title: "Work",
  description:
    "The roles I hold and have held across Gujarati television, a school campus and a foundation.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <main id="main">
      <section className="ph">
        <div className="wrap">
          <p className="eyebrow">Work</p>
          <h1>
            Roles, <em>and what I&rsquo;ve made.</em>
          </h1>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="roles-h">
        <div className="wrap">
          <h2 id="roles-h" className="sr-only">
            Roles
          </h2>
          <ul className="rolelist">
            {roles.map((r) => (
              <li key={r.id}>
                <h3 className="h3">{r.title}</h3>
                <span className="org">
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="link">
                      {r.organisation}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    r.organisation
                  )}
                </span>
                {r.state && r.status === "verified" ? (
                  <span className="state" data-state={r.state}>
                    {r.state === "current" ? "Current" : "Past"}
                  </span>
                ) : (
                  <span />
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" data-tone="tint" aria-labelledby="projects-h">
        <div className="wrap">
          <h2 id="projects-h" className="h2" style={{ marginBottom: "clamp(24px, 4vw, 48px)" }}>
            Projects
          </h2>
          {projects.length > 0 ? (
            <ProjectIndex projects={projects} />
          ) : (
            <p className="lede muted">Projects will be listed here as they are added. Books, shows and more are on the way.</p>
          )}
        </div>
      </section>
    </main>
  );
}
