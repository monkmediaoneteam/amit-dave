import type { Metadata } from "next";
import { BlockText, Confirm } from "@/components/Draft";
import { NextChapter } from "@/components/NextChapter";
import { PageHead } from "@/components/PageHead";
import { showDraft, visible } from "@/content/draft";
import { pageMeta } from "@/content/meta";
import { defaults } from "@/content/defaults";
import { getDoc } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: defaults.story.story.title,
  description:
    "From Gujarati television newsrooms to building a burdenless, skill-based school system: the journey of Amit Dave.",
  path: "/story",
});

export default async function StoryPage() {
  const { sections, story, timeline } = await getDoc("story");
  const shown = sections.filter((s) => visible(s.status));
  const entries = timeline.filter((t) => visible(t.status));

  return (
    <main id="main">
      <PageHead eyebrow="Story" title={story.title} standfirst={story.standfirst} />

      <div className="story">
        {shown.map((s) => {
          const body = (
            <>
              <div className="story-side">
                <h2 className="h2">{s.heading}</h2>
                {s.when?.text && visible(s.when.status) ? (
                  <p className="story-when">
                    <Confirm inline note={s.when.note}>
                      {s.when.text}
                    </Confirm>
                  </p>
                ) : null}
              </div>
              <div className="prose">
                {s.blocks.map((b, i) => (
                  <BlockText key={i} block={b} />
                ))}
              </div>
            </>
          );
          return (
            <section key={s.id} id={s.id} className="wrap story-row" aria-label={s.heading}>
              {s.status === "CONFIRM" ? (
                <Confirm note={s.note}>
                  <div className="story-row-in">{body}</div>
                </Confirm>
              ) : (
                <div className="story-row-in">{body}</div>
              )}
            </section>
          );
        })}
      </div>

      <section className="section" data-tone="tint" aria-labelledby="timeline-title">
        <div className="wrap">
          <h2 id="timeline-title" className="h2">
            The journey so far
          </h2>
          <ol className="timeline" data-dated={entries.every((t) => visible(t.yearStatus)) ? "" : undefined}>
            {entries.map((t) => {
              const yearShown = visible(t.yearStatus);
              const draftOnly = showDraft && (t.status === "CONFIRM" || t.yearStatus === "CONFIRM");
              return (
                <li key={`${t.label}-${t.org}`} data-confirm={draftOnly ? "" : undefined}>
                  <span className="timeline-year">
                    {yearShown ? t.year : null}
                    {draftOnly ? <small className="confirm-badge">Needs confirmation</small> : null}
                  </span>
                  <span className="timeline-what">
                    <b>{t.label}</b>
                    <span>{t.org}</span>
                    {draftOnly && t.note ? <small className="confirm-note">{t.note}</small> : null}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <NextChapter />
    </main>
  );
}
