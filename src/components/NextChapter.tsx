import Link from "next/link";
import { getDoc } from "@/lib/content";

/** "What's next": stated intent only, never announced work. Used on Home and at the end of Story. */
export async function NextChapter() {
  const { nextChapter } = await getDoc("home");
  return (
    <section className="section next" data-tone="tint" aria-labelledby="next-title">
      <div className="wrap next-grid">
        <div>
          <p id="next-title" className="eyebrow">
            {nextChapter.heading}
          </p>
          <p className="next-display reveal">
            {nextChapter.display.map((w) => (
              <span key={w}>{w} </span>
            ))}
          </p>
        </div>
        <div className="next-body">
          <p className="lede">{nextChapter.body}</p>
          <p className="small">{nextChapter.footnote}</p>
          <Link href={nextChapter.cta.href} className="btn">
            {nextChapter.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
