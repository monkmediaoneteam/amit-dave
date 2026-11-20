import {
  BookOpen,
  Clapperboard,
  Compass,
  GraduationCap,
  Handshake,
  Landmark,
  Layers,
  Mountain,
  Newspaper,
  Target,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticlePreview } from "@/components/ArticlePreview";
import { ExtIcon } from "@/components/ExtIcon";
import { HeroComposition } from "@/components/HeroComposition";
import { IconTiles } from "@/components/IconTiles";
import { Journey } from "@/components/Journey";
import { OrgLogo } from "@/components/OrgLogo";
import { ProjectIndex } from "@/components/ProjectIndex";
import { Statement } from "@/components/Statement";
import { articles } from "@/content/articles";
import { initiatives } from "@/content/initiatives";
import { orgs } from "@/content/organisations";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Amit Dave",
    locale: "en_IN",
    title: "Amit Dave: educator, foundation chairman, TV news producer",
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary_large_image", title: "Amit Dave", description: site.description },
};

export default function Home() {
  return (
    <main id="main">
      <HeroComposition />

      {/* what I lead today */}
      <section className="section" data-tone="tint" aria-labelledby="lead-title">
        <div className="wrap">
          <h2 id="lead-title" className="h2 sec-title">
            Leading today
          </h2>
          <ul className="cards">
            {initiatives
              .filter((i) => i.summary)
              .map((i) => {
                const org = orgs[i.orgId];
                return (
                  <li key={i.id}>
                    <article className="card">
                      <OrgLogo org={org} size="lg" />
                      <p className="card-role">{i.role}</p>
                      <h3 className="card-name">{org.name}</h3>
                      <p className="card-line">{i.summary}</p>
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

      {/* the career, step by step */}
      <section id="journey" className="section" aria-labelledby="journey-title">
        <div className="wrap">
          <h2 id="journey-title" className="h2 sec-title">
            My journey
          </h2>
          <Journey />
        </div>
      </section>

      {/* aim + values */}
      <section className="section" data-tone="tint" aria-labelledby="aim-title">
        <div className="wrap">
          <Statement
            as="h2"
            id="aim-title"
            className="statement"
            text="My aim: education without the burden, and a system that builds skills."
          />
          <div className="sec-gap" />
          <h3 className="h3 sec-sub">What I stand for</h3>
          <IconTiles
            label="Values"
            items={[
              { icon: Target, title: "Perfection" },
              { icon: Mountain, title: "Never give up" },
              { icon: Compass, title: "Whatever happens is for good" },
            ]}
          />
        </div>
      </section>

      {/* what's next */}
      <section className="section" aria-labelledby="next-title">
        <div className="wrap">
          <h2 id="next-title" className="h2 sec-title">
            What&rsquo;s next
          </h2>
          <IconTiles
            label="Plans"
            items={[
              { icon: BookOpen, title: "Books" },
              { icon: Clapperboard, title: "Shows" },
              { icon: Layers, title: "Projects" },
            ]}
          />
          <p className="sec-note">Nothing is announced yet.</p>
        </div>
      </section>

      {projects.length > 0 ? (
        <section className="section" style={{ paddingTop: 0 }} aria-labelledby="work-title">
          <div className="wrap">
            <h2 id="work-title" className="h2 sec-title">
              Selected work
            </h2>
            <ProjectIndex projects={projects} />
          </div>
        </section>
      ) : null}

      {articles.length > 0 ? (
        <section className="section" style={{ paddingTop: 0 }} aria-labelledby="writing-title">
          <div className="wrap">
            <h2 id="writing-title" className="h2 sec-title">
              Writing
            </h2>
            <ArticlePreview items={articles.slice(0, 3)} />
          </div>
        </section>
      ) : null}

      {/* who should write */}
      <section className="section" data-tone="tint" aria-labelledby="who-title">
        <div className="wrap">
          <h2 id="who-title" className="h2 sec-title">
            Write to me about
          </h2>
          <IconTiles
            label="Topics"
            items={[
              { icon: Newspaper, title: "Media & editorial", href: "/contact" },
              { icon: Landmark, title: "Government & institutions", href: "/contact" },
              { icon: GraduationCap, title: "Schools, parents & students", href: "/contact" },
              { icon: Handshake, title: "Brands & collaborations", href: "/contact" },
            ]}
          />
          <p className="sec-note">
            <Link href="/contact" className="text-link">
              Open the contact form <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
