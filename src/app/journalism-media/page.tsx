import type { Metadata } from "next";
import Link from "next/link";
import { OrgLogo } from "@/components/OrgLogo";
import { ProjectIndex } from "@/components/ProjectIndex";
import { pageMeta } from "@/content/meta";
import { orgs } from "@/content/organisations";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Journalism & Media",
  description: "My years in Gujarati television news: bulletin production at ETV Gujarati and senior production at TV9.",
  path: "/journalism-media",
});

export default function JournalismMediaPage() {
  const newsroom = roles.filter((r) => ["bulletin-producer", "senior-producer"].includes(r.id));
  const productions = projects.filter((p) => p.area === "journalism" || p.area === "creative");

  return (
    <main id="main">
      <section className="ph" data-tone="night">
        <div className="wrap">
          <p className="eyebrow">Journalism &amp; Media</p>
          <h1>
            Gujarati television news, <em>from the desk.</em>
          </h1>
        </div>
      </section>

      <section className="section" aria-labelledby="record-h">
        <div className="wrap">
          <h2 id="record-h" className="sr-only">
            Newsroom roles
          </h2>
          <ul className="cards">
            {newsroom.map((r) => {
              const org = orgs[r.orgId];
              return (
                <li key={r.id}>
                  <article className="card">
                    <OrgLogo org={org} size="lg" />
                    <p className="card-role">{r.title}</p>
                    <h3 className="card-name">{org.name}</h3>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="production" className="section" data-tone="tint" aria-labelledby="prod-h">
        <div className="wrap">
          <h2 id="prod-h" className="h2 sec-title">
            Programmes
          </h2>
          {productions.length > 0 ? (
            <ProjectIndex projects={productions} />
          ) : (
            <div className="cta-band">
              <p className="lede">Bulletins and programmes. A fuller list is coming. Editors, write to me.</p>
              <Link href={`mailto:${site.email}`} className="btn">
                Write to me
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
