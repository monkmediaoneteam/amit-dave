import { roles } from "@/content/roles";

/** What I do now, and where I came from. Verified roles only, no years. */
export function NowBefore() {
  const verified = roles.filter((r) => r.status === "verified");
  const now = verified.filter((r) => r.state === "current");
  const before = verified.filter((r) => r.state === "past");

  const col = (label: string, list: typeof now, live: boolean) => (
    <div>
      <p className="nb-label" data-live={live ? "" : undefined}>
        {label}
      </p>
      <ul>
        {list.map((r) => (
          <li key={r.id}>
            <b>{r.title}</b>
            <span>{r.organisation}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="nb">
      {col("Now", now, true)}
      {col("Before", before, false)}
    </div>
  );
}
