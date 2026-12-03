"use client";

import { Send } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/content/site";

/** The underline is one shared element: it springs from link to link as the route changes. */
export function NavLinks({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  const items: NavItem[] = [{ href: "/", label: "Home" }, ...nav];

  return (
    <>
      {items.map((item) => {
        const current = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/");
        const cta = item.href === "/contact";
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cta ? "nav-cta" : undefined}
            aria-current={current ? "page" : undefined}
          >
            {cta ? <Send size={15} strokeWidth={2} aria-hidden="true" /> : null}
            <span>{item.short ?? item.label}</span>
            {current && !cta ? (
              <motion.span
                layoutId="nav-underline"
                className="nav-line"
                transition={{ type: "spring", duration: 0.45, bounce: 0.12 }}
              />
            ) : null}
          </Link>
        );
      })}
    </>
  );
}
