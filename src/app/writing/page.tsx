import type { Metadata } from "next";
import Link from "next/link";
import { ArticlePreview } from "@/components/ArticlePreview";
import { articles } from "@/content/articles";
import { pageMeta } from "@/content/meta";

export const metadata: Metadata = pageMeta({
  title: "Writing",
  description: "Articles, columns and short videos by Amit Dave.",
  path: "/writing",
});

export default function WritingPage() {
  return (
    <main id="main">
      <section className="ph">
        <div className="wrap">
          <p className="eyebrow">Writing</p>
          <h1>
            Writing, <em>soon.</em>
          </h1>
          <p className="lede">
            I haven&rsquo;t published here yet. I&rsquo;m planning articles, columns and short videos.
          </p>
        </div>
      </section>

      {articles.length > 0 ? (
        <section className="section" style={{ paddingTop: 0 }} aria-labelledby="pieces-h">
          <div className="wrap">
            <h2 id="pieces-h" className="sr-only">
              Pieces
            </h2>
            <ArticlePreview items={articles} />
          </div>
        </section>
      ) : (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Link href="/contact" className="text-link">
              Write to me in the meantime <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
