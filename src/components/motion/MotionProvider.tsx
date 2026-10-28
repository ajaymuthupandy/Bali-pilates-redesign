"use client";

import { LazyMotion } from "framer-motion";

// Animation features (including layout animations) load after hydration instead of
// shipping in the initial bundle. Components use the lightweight `m` primitives.
const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
