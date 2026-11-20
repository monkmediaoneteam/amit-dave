"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

/** The blue underline is one shared element: it springs from link to link as the route changes. */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {site.nav.map((item) => {
        const current = pathname === item.href || pathname.startsWith(item.href + "/");
        return (
          <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>
            {item.label}
            {current ? (
              <motion.span
                layoutId="nav-underline"
                className="nav-dot"
                transition={{ type: "spring", duration: 0.45, bounce: 0.12 }}
              />
            ) : null}
          </Link>
        );
      })}
    </>
  );
}
