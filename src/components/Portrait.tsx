"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";
import { portrait } from "@/content/site";

/**
 * The portrait, as supplied, with nothing behind or over it. It drifts a few
 * pixels with the pointer on a spring (fine pointers only, off under reduced motion).
 */
export function Portrait() {
  const x = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 90, damping: 20, mass: 1 });

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => x.set((e.clientX / window.innerWidth - 0.5) * -12);
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x]);

  return (
    <div className="hero-portrait" style={{ aspectRatio: `${portrait.width} / ${portrait.height}` }}>
      <motion.div className="hero-portrait-in" style={{ x: sx }}>
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          priority
          sizes="(min-width: 900px) 42vw, 90vw"
          style={{ objectFit: "contain", objectPosition: "50% 100%" }}
        />
      </motion.div>
    </div>
  );
}
