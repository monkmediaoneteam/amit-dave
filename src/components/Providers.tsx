"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { Toaster } from "sonner";

/**
 * MotionConfig honours prefers-reduced-motion for every Motion animation
 * (transforms and layout stop, opacity stays). Sonner renders the form feedback.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster position="bottom-center" theme="light" />
    </MotionConfig>
  );
}
