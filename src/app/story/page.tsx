import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "@/content/meta";
import { portrait } from "@/content/site";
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
      <section className="ph">
        <div className="wrap">
          <p className="eyebrow">My story</p>
          <h1>
            A newsroom, a school, <em>a foundation.</em>
          </h1>
          <p className="lede">Three jobs that look unrelated. Here is how they fit together.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap g12 story-page">
          <aside>
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              sizes="(min-width: 900px) 30vw, 90vw"
            />
          </aside>
          <article>
            {story.map((block) => (
              <section key={block.title} aria-labelledby={`s-${block.title}`}>
                <h2 id={`s-${block.title}`} className="h3">
                  {block.title}
                </h2>
                {block.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}
