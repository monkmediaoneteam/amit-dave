import type { Metadata } from "next";
import Link from "next/link";
import { ProjectIndex } from "@/components/ProjectIndex";
import { pageMeta } from "@/content/meta";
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
            Newsrooms, bulletins, <em>programmes.</em>
          </h1>
          <p className="lede">I started in Gujarati television news and built my working life around it.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="record-h">
        <div className="wrap">
          <h2 id="record-h" className="sr-only">
            Where I worked
          </h2>
          <ul className="bigroles">
            {newsroom.map((r) => (
              <li key={r.id}>
                <h3 className="role-t">{r.title}</h3>
                <span className="org">{r.organisation}</span>
                <span className="state">Past</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="production" className="section" data-tone="tint" aria-labelledby="prod-h">
        <div className="wrap">
          <h2 id="prod-h" className="h2" style={{ marginBottom: "clamp(24px, 4vw, 48px)" }}>
            Programmes
          </h2>
          {productions.length > 0 ? (
            <ProjectIndex projects={productions} />
          ) : (
            <div className="cta-band">
              <p className="lede">
                I&rsquo;ve produced daily news bulletins and programmes. A fuller list will be added here. Editors and
                programme-makers can write to me directly.
              </p>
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
