import type { Project } from "@/content/types";

/** Real entries only. Callers decide what to say (or show nothing) when the list is empty. */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  return (
    <ul className="projlist">
      {projects.map((p) => (
        <li key={p.slug}>
          <h3 className="h3">{p.title}</h3>
          <p className="meta">
            {[p.role, p.organisation, p.year].filter(Boolean).join(" · ")}
          </p>
          {p.summary ? <p className="muted prose">{p.summary}</p> : null}
        </li>
      ))}
    </ul>
  );
}
