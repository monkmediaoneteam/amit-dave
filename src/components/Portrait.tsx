"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";
import { portrait } from "@/content/site";

/**
 * The photograph stands directly on the page. Nothing sits over it.
 * One decorative touch: it drifts a few pixels with the pointer on a spring
 * (fine pointers only, off under reduced motion). The image is scaled up from
 * its bottom edge so the drift never exposes a gap.
 */
export function Portrait() {
  const x = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 90, damping: 20, mass: 1 });

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => x.set((e.clientX / window.innerWidth - 0.5) * -14);
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x]);

  return (
    <div className="hero-portrait">
      <motion.div className="hero-portrait-in" style={{ x: sx, scale: 1.05 }}>
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          priority
          sizes="(min-width: 900px) 34vw, 90vw"
        />
      </motion.div>
    </div>
  );
}
