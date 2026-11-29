"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import type { NavItem } from "@/content/site";
import { MobileNavigation } from "./MobileNavigation";
import { NavLinks } from "./NavLinks";

/**
 * Fixed header. At the top of a page it is transparent over the dark page
 * head; once you scroll it turns to white paper. It leaves while you read down
 * and returns the moment you scroll up or tab into it.
 */
export function SiteHeader({ nav, email }: { nav: NavItem[]; email: string }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const last = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
    const delta = y - last.current;
    if (Math.abs(delta) > 6) {
      setHidden(delta > 0 && y > 240);
      last.current = y;
    }
  });

  return (
    <motion.header
      className="mast"
      data-scrolled={scrolled ? "" : undefined}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="wrap mast-in">
        <Link href="/" className="wordmark" aria-label="Amit Dave, home">
          Amit Dave
        </Link>
        <nav className="nav" aria-label="Primary">
          <NavLinks nav={nav} />
        </nav>
        <MobileNavigation nav={nav} email={email} />
      </div>
    </motion.header>
  );
}
