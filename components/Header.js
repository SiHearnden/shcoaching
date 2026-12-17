"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-dark py-2 text-center text-xs text-[#eaf4ec] sm:text-sm">
        <div className="mx-auto flex w-[min(1120px,92%)] flex-wrap justify-center gap-x-4 gap-y-1 sm:justify-between">
          <span>{site.topbar.left}</span>
          <span className="hidden sm:inline">{site.topbar.right}</span>
        </div>
      </div>

      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-line bg-white/80 shadow-[0_8px_30px_#0000000d] backdrop-blur-xl"
            : "border-b border-transparent bg-white"
        }`}
      >
        <div
          className={`mx-auto flex w-[min(1120px,92%)] items-center justify-between gap-6 transition-all duration-300 ${
            scrolled ? "min-h-[64px]" : "min-h-[82px]"
          }`}
        >
          <a href="#home" className="flex items-center gap-3 no-underline">
            <img
              src={site.brand.logo}
              alt={site.brand.logoAlt}
              className={`rounded-full bg-black object-contain transition-all duration-300 ${
                scrolled ? "h-10 w-10" : "h-12 w-12 md:h-16 md:w-16"
              }`}
            />
            <span className="text-sm font-extrabold tracking-wide md:text-base">
              {site.brand.name}
              <small className="block text-[0.72rem] font-semibold tracking-[0.12em] text-muted">
                {site.brand.tagline}
              </small>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 rounded-full bg-ink/[0.04] p-1 md:flex">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-semibold no-underline transition-colors hover:bg-white hover:text-green-dark hover:shadow-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.navCta.href}
              className="hidden rounded-full bg-gradient-to-r from-green to-lime px-5 py-2.5 text-sm font-extrabold text-[#102016] no-underline shadow-[0_8px_22px_#25c75b2b] transition-transform hover:-translate-y-0.5 md:inline-block"
            >
              {site.navCta.label}
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="grid h-11 w-11 place-items-center rounded-xl border border-line md:hidden"
            >
              <span className={`block h-0.5 w-5 bg-ink transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`mt-1.5 block h-0.5 w-5 bg-ink transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-line bg-white/95 backdrop-blur md:hidden"
            >
              <div className="mx-auto flex w-[min(1120px,92%)] flex-col gap-1 py-4">
                {site.nav.map((item, i) => (
                  <motion.a
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 font-semibold no-underline hover:bg-soft"
                  >
                    {item.label}
                  </motion.a>
                ))}
                <a
                  href={site.navCta.href}
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-full bg-gradient-to-r from-green to-lime px-5 py-3 text-center font-extrabold text-[#102016] no-underline"
                >
                  {site.navCta.label}
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
