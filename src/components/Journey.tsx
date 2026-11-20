"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { journey } from "@/content/journey";
import { orgs } from "@/content/organisations";
import { OrgLogo } from "./OrgLogo";

/**
 * The career as three scroll-driven stages. The left panel stays put and its
 * counter and title swap as each stage crosses the middle of the screen; a line
 * fills down the stages as you scroll. The stage list itself is ordinary content,
 * so the sticky panel is decorative and hidden from assistive tech.
 */
export function Journey() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // The active stage follows scroll progress through the list, so the last stage is always reachable.
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.max(0, Math.min(journey.length - 1, Math.floor(p * journey.length))));
  });

  const stage = journey[active];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="journey g12">
      <div className="journey-side" aria-hidden="true">
        <p className="journey-count">
          {pad(active + 1)}
          <span>/{pad(journey.length)}</span>
        </p>
        <div className="journey-swap">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={stage.id}
              className="journey-name"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            >
              {stage.title}
            </motion.p>
          </AnimatePresence>
        </div>
        <ol className="journey-dots">
          {journey.map((s, i) => (
            <li key={s.id} data-on={i <= active ? "" : undefined} />
          ))}
        </ol>
      </div>

      <div ref={listRef} className="journey-list">
        <div className="journey-track" aria-hidden="true">
          <motion.span style={{ scaleY: fill }} />
        </div>
        {journey.map((st) => (
          <section
            key={st.id}
            className="stage"
            aria-labelledby={`stage-${st.id}`}
          >
            <h3 id={`stage-${st.id}`} className="stage-title">
              {st.title}
            </h3>
            <p className="stage-line">{st.line}</p>
            <ul className="steps">
              {st.steps.map((s) => {
                const org = orgs[s.orgId];
                return (
                  <li key={s.orgId} className="step">
                    <OrgLogo org={org} />
                    <div>
                      <b>{s.role}</b>
                      <span>{org.name}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
