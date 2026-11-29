import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { pageMeta } from "@/content/meta";
import { articles } from "@/content/writing";

export const metadata: Metadata = pageMeta({
  title: "Writing",
  description: "Articles, columns and short videos by Amit Dave.",
  path: "/writing",
});

/** Hidden (404, and absent from navigation and sitemap) until at least one piece is published. */
export default function WritingPage() {
  if (articles.length === 0) notFound();

  return (
    <main id="main">
      <PageHead eyebrow="Writing" title="Writing" />
      <section className="section" aria-label="Pieces">
        <div className="wrap">
          <ul className="rows">
            {articles.map((a) => (
              <li key={a.slug}>
                <span className="rows-when">
                  {new Date(a.date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
                </span>
                <span className="rows-what">
                  {a.videoUrl ? (
                    <a href={a.videoUrl} target="_blank" rel="noopener noreferrer" className="press-link">
                      <b>{a.title}</b>
                    </a>
                  ) : (
                    <b>{a.title}</b>
                  )}
                  <span>{a.summary}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
