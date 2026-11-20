import { Compass, Mountain, Target } from "lucide-react";
import type { Metadata } from "next";
import { IconTiles } from "@/components/IconTiles";
import { Journey } from "@/components/Journey";
import { pageMeta } from "@/content/meta";

export const metadata: Metadata = pageMeta({
  title: "My story",
  description:
    "From Gujarati television newsrooms to a school campus and a foundation: Amit Dave's career, step by step.",
  path: "/story",
});

export default function StoryPage() {
  return (
    <main id="main">
      <section className="ph" data-tone="tint">
        <div className="wrap">
          <p className="eyebrow">My story</p>
          <h1>
            From the newsroom <em>to the classroom.</em>
          </h1>
        </div>
      </section>

      <section className="section" aria-label="Career journey">
        <div className="wrap">
          <Journey />
        </div>
      </section>

      <section className="section" data-tone="tint" aria-labelledby="stand-title">
        <div className="wrap">
          <h2 id="stand-title" className="h2 sec-title">
            What I stand for
          </h2>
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
    </main>
  );
}
