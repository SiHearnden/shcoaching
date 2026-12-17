"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { site } from "@/content/site";

const KEY = "cookie-notice-dismissed";

// A small notice shown until the visitor clicks the button. The site sets no tracking
// cookies, so this is an information notice, not a consent request.
export default function CookieBanner() {
  const c = site.cookieBanner;
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <m.div
          role="region"
          aria-label="Cookie notice"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl bg-ink p-5 text-sm text-white shadow-2xl md:flex-row md:items-center md:justify-between"
        >
          <p className="leading-relaxed">
            {c.text}{" "}
            <a href="/cookies" className="font-bold text-lime underline">
              {c.link}
            </a>
          </p>
          <button
            type="button"
            onClick={dismiss}
            className="shrink-0 rounded-full bg-gradient-to-r from-green to-lime px-5 py-2 font-extrabold text-[#102016]"
          >
            {c.button}
          </button>
        </m.div>
      )}
    </AnimatePresence>
  );
}