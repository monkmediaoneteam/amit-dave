"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; badge?: number };

/** Section navigation that shows where you are, with an unread count on Messages. */
export function AdminNav({ items, unread }: { items: Item[]; unread: number }) {
  const path = usePathname();
  const all: Item[] = [
    { href: "/admin", label: "Overview" },
    ...items,
    { href: "/admin/messages", label: "Messages", badge: unread },
  ];
  return (
    <nav className="ad-side" aria-label="Sections">
      {all.map((i) => {
        const current = i.href === "/admin" ? path === "/admin" : path === i.href || path.startsWith(`${i.href}/`);
        return (
          <Link key={i.href} href={i.href} aria-current={current ? "page" : undefined}>
            {i.label}
            {i.badge ? (
              <span className="ad-badge" aria-label={`${i.badge} unread`}>
                {i.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
