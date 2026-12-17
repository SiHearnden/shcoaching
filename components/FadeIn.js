"use client";

import { m } from "framer-motion";

// Wrap any block in <FadeIn> to make it slide up and fade in when scrolled into view.
export default function FadeIn({ children, delay = 0, y = 28, className = "" }) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </m.div>
  );
}
