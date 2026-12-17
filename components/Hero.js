"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { site } from "@/content/site";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  const h = site.hero;

  // The logo tilts gently towards the mouse.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative overflow-hidden bg-dark py-14 text-white md:py-24"
    >
      {/* animated gradient mesh */}
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <div className="absolute -left-20 top-0 h-[28rem] w-[28rem] rounded-full bg-green/30 blur-[120px] animate-float" />
        <div className="absolute right-0 top-10 h-[24rem] w-[24rem] rounded-full bg-lime/20 blur-[120px] animate-float [animation-delay:2s]" />
        <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-emerald-700/40 blur-[100px] animate-float [animation-delay:4s]" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto grid w-[min(1120px,92%)] items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-lime">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              {h.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="my-6 text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.05em]"
          >
            {h.headline}{" "}
            <span className="bg-gradient-to-r from-lime via-green to-lime bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer">
              {h.headlineHighlight}
            </span>
          </motion.h1>

          <motion.p variants={item} className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            {h.body}
          </motion.p>

          <motion.div variants={item} className="my-7 text-sm font-black tracking-[0.14em] text-lime/90 md:text-base">
            {h.tagline}
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap gap-3">
            <a
              href={h.cta.href}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-green to-lime px-6 py-3.5 font-extrabold text-[#102016] no-underline shadow-[0_10px_30px_#25c75b40] transition-transform hover:scale-105"
            >
              <span className="relative z-10">{h.cta.label}</span>
              <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a
              href="#approach"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 font-bold text-white no-underline backdrop-blur transition hover:border-lime hover:text-lime"
            >
              How it works
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="flex justify-center [perspective:1000px]"
        >
          <motion.div style={{ rotateX, rotateY }} className="relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-green/40 to-lime/30 blur-3xl" />
            <img
              src={h.logo}
              alt={h.logoAlt}
              className="w-[min(72%,420px)] rounded-full shadow-[0_30px_80px_#000a] ring-1 ring-white/10 animate-float md:w-[min(100%,420px)]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
