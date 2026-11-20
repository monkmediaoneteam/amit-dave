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
      <section className="ph" data-tone="tint">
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

      <section className="section" aria-labelledby="pieces-h">
        <div className="wrap">
          {articles.length > 0 ? (
            <>
              <h2 id="pieces-h" className="sr-only">
                Pieces
              </h2>
              <ArticlePreview items={articles} />
            </>
          ) : (
            <div className="cta-band">
              <p className="lede">Until then, I&rsquo;m happy to hear from editors, readers and collaborators.</p>
              <Link href="/contact" className="btn">
                Write to me
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
