import type { LucideIcon } from "lucide-react";
import Link from "next/link";

export type Tile = { icon: LucideIcon; title: string; note?: string; href?: string };

/** A row of icon tiles. Title first, a few words at most. Tiles with an href are links. */
export function IconTiles({ items, label }: { items: Tile[]; label: string }) {
  return (
    <ul className="tiles" aria-label={label}>
      {items.map(({ icon: Icon, title, note, href }) => {
        const body = (
          <>
            <span className="tile-icon">
              <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <b>{title}</b>
            {note ? <span className="tile-note">{note}</span> : null}
          </>
        );
        return (
          <li key={title}>
            {href ? (
              <Link href={href} className="tile">
                {body}
              </Link>
            ) : (
              <div className="tile">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
