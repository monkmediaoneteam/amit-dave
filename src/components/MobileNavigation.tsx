"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Drawer } from "vaul";
import type { NavItem } from "@/content/site";

/**
 * Vaul bottom sheet: drag it down (or flick it) to dismiss, Escape closes,
 * focus is trapped and returned. Picked from the curated list instead of hand-rolled.
 */
export function MobileNavigation({ nav, email }: { nav: NavItem[]; email: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const items = [{ href: "/", label: "Home" }, ...nav];

  return (
    <Drawer.Root open={open} onOpenChange={setOpen}>
      <Drawer.Trigger asChild>
        <button type="button" className="menu-btn">
          Menu
        </button>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Overlay className="drawer-overlay" />
        <Drawer.Content className="drawer" aria-describedby={undefined}>
          <Drawer.Title className="sr-only">Site navigation</Drawer.Title>
          <div className="drawer-grab" aria-hidden="true" />
          <nav aria-label="Mobile" className="drawer-list">
            <ul>
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="drawer-foot">
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
