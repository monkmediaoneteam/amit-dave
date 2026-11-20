"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Fragment, useRef, type ElementType } from "react";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

/**
 * One statement that reads itself in as you scroll: each word goes from faint
 * to full, left to right, driven by scroll position (opacity only).
 * Used once per page, for the sentence that carries the story.
 */
export function Statement({
  text,
  as: Tag = "h2",
  id,
  className = "",
}: {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.3"] });
  const words = text.split(" ");

  if (reduce) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} id={id} className={className}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1.8 / words.length);
        return (
          <Fragment key={i}>
            <Word progress={scrollYProgress} range={[start * 0.85, end]}>
              {w}
            </Word>
            {i < words.length - 1 ? " " : ""}
          </Fragment>
        );
      })}
    </Tag>
  );
}
