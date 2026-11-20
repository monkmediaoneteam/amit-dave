import type { Metadata } from "next";
import { Portrait } from "@/components/Portrait";
import { pageMeta } from "@/content/meta";
import { story } from "@/content/story";

export const metadata: Metadata = pageMeta({
  title: "My story",
  description:
    "How I went from producing television news in Gujarati to leading a school campus and chairing a foundation.",
  path: "/story",
});

export default function StoryPage() {
  return (
    <main id="main">
      <section className="ph" data-tone="tint">
        <div className="wrap g12">
          <div className="ph-copy">
            <p className="eyebrow">My story</p>
            <h1>
              A newsroom, a school, <em>a foundation.</em>
            </h1>
            <p className="lede">Three jobs that look unrelated. Here is how they fit together.</p>
          </div>
          <Portrait />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {story.map((block, i) => (
            <section key={block.title} className={`row${i === 3 ? " row--big" : ""}`} aria-labelledby={`s-${i}`}>
              <h2 id={`s-${i}`} className="h3">
                {block.title}
              </h2>
              <div>
                {block.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
