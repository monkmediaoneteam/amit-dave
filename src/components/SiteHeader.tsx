"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import type { NavItem } from "@/content/site";
import { MobileNavigation } from "./MobileNavigation";
import { NavLinks } from "./NavLinks";

/**
 * Fixed header. Clean white paper surface with a navy-and-gold book emblem,
 * centered navigation links, and a dark navy Contact pill. Leaves while you
 * read down and returns the moment you scroll up or tab into it.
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
          <svg
            className="wordmark-icon"
            viewBox="0 0 36 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18 7C14 4.2 8.5 3.8 3.5 5.2V25.5C8.5 24 14 24.5 18 27.5C22 24.5 27.5 24 32.5 25.5V5.2C27.5 3.8 22 4.2 18 7Z"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path d="M18 7V27.5" stroke="currentColor" strokeWidth="1.9" />
            <path
              d="M8 10.5C11 9.8 13.5 10.3 15.5 11.4M8 15.5C11 14.8 13.5 15.3 15.5 16.4"
              stroke="#f58a1f"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M28 10.5C25 9.8 22.5 10.3 20.5 11.4M28 15.5C25 14.8 22.5 15.3 20.5 16.4"
              stroke="#f58a1f"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
          <span className="wordmark-text">
            <b>Amit Dave</b>
            <small>Educationist · Institution Builder · Producer</small>
          </span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <NavLinks nav={nav} />
        </nav>
        <MobileNavigation nav={nav} email={email} />
      </div>
    </motion.header>
  );
}
