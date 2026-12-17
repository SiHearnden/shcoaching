"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

// Loads only the animation features the site uses (smaller download), and makes
// every Framer Motion animation respect the visitor's reduced-motion setting.
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}