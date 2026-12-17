"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/site";

// Full-screen loading view: shows the logo until the page has loaded
// (with a short minimum time so it doesn't just flicker).
const MIN_DISPLAY_MS = 1200;

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const minTime = new Promise((resolve) => setTimeout(resolve, MIN_DISPLAY_MS));
    const pageReady = new Promise((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    });
    Promise.all([minTime, pageReady]).then(() => setLoading(false));
  }, []);

  // Stop the page scrolling underneath the loader.
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] grid place-items-center bg-dark"
          role="status"
          aria-label="Loading"
        >
          <div className="relative grid place-items-center">
            {/* soft pulsing ring behind the logo */}
            <motion.span
              className="absolute h-36 w-36 rounded-full border-2 border-green/40 md:h-52 md:w-52"
              animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.img
              src={site.brand.logo}
              alt={site.brand.logoAlt}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-32 w-32 rounded-full bg-black object-contain shadow-[0_0_60px_#25c75b55] md:h-44 md:w-44"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
