import type { Article } from "@/content/types";

const fmt = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

/** Real entries only. */
export function ArticlePreview({ items }: { items: Article[] }) {
  return (
    <ol className="artlist">
      {items.map((a) => (
        <li key={a.slug}>
          <p className="meta">
            {a.format} · <time dateTime={a.date}>{fmt(a.date)}</time>
          </p>
          <h3 className="h3">{a.title}</h3>
          <p className="muted prose">{a.dek}</p>
        </li>
      ))}
    </ol>
  );
}
