"use client";

import { m, useMotionValue, useSpring, useTransform } from "framer-motion";
import { site } from "@/content/site";
import Marquee from "@/components/Marquee";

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
      className="relative flex min-h-[calc(100dvh-120px)] items-center overflow-hidden bg-dark pb-28 pt-12 text-white md:pb-24 md:pt-10"
    >
      {/* animated gradient mesh */}
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <m.div animate={{ y: [0, -14, 0] }} transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }} className="absolute -left-20 top-0 h-[28rem] w-[28rem] rounded-full bg-green/30 blur-[120px]" />
        <m.div animate={{ y: [0, -14, 0] }} transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay: 2 }} className="absolute right-0 top-10 h-[24rem] w-[24rem] rounded-full bg-lime/20 blur-[120px]" />
        <m.div animate={{ y: [0, -14, 0] }} transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay: 4 }} className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-emerald-700/40 blur-[100px]" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto grid w-[min(1440px,94%)] items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <m.div variants={container} initial="hidden" animate="show">
          <m.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-lime">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              {h.eyebrow}
            </span>
          </m.div>

          <m.h1
            variants={item}
            className="my-[2.5dvh] text-[clamp(2.25rem,min(11vw,7vh),7rem)] font-extrabold leading-[0.98] tracking-[-0.05em] md:my-[2vh]"
          >
            {h.headline}{" "}
            <m.span
              animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
              transition={{ duration: 4, ease: "linear", repeat: Infinity }}
              className="bg-gradient-to-r from-lime via-green to-lime bg-[length:200%_auto] bg-clip-text text-transparent"
            >
              {h.headlineHighlight}
            </m.span>
          </m.h1>

          <m.p variants={item} className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            {h.body}
          </m.p>

          <m.div variants={item} className="my-[2dvh] text-sm font-black tracking-[0.14em] text-lime/90 md:my-7 md:text-base">
            {h.tagline}
          </m.div>

          <m.div variants={item} className="flex flex-wrap gap-3">
            <m.a
              href={h.cta.href}
              initial="rest"
              whileHover="hover"
              whileTap={{ scale: 0.97 }}
              variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="relative inline-block overflow-hidden rounded-full bg-gradient-to-r from-green to-lime px-6 py-3.5 font-extrabold text-[#102016] no-underline shadow-[0_10px_30px_#25c75b40]"
            >
              <span className="relative z-10">{h.cta.label}</span>
              <m.span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                style={{ skewX: -20 }}
                variants={{
                  rest: { x: "-120%", transition: { duration: 0 } },
                  hover: { x: "260%", transition: { duration: 0.8, ease: "easeOut" } },
                }}
              />
            </m.a>
            <a
              href="#approach"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 font-bold text-white no-underline backdrop-blur transition hover:border-lime hover:text-lime"
            >
              How it works
            </a>
          </m.div>
        </m.div>

        <m.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="flex justify-center [perspective:1000px]"
        >
          <m.div style={{ rotateX, rotateY }} className="relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-green/40 to-lime/30 blur-3xl" />
            <img
              src={h.logo}
              alt={h.logoAlt}
              className="hidden w-[min(72%,420px)] rounded-full shadow-[0_30px_80px_#000a] ring-1 ring-white/10 animate-float md:block md:w-[min(100%,min(560px,56vh))] xl:w-[min(100%,min(640px,60vh))]"
            />
          </m.div>
        </m.div>
      </div>
      <div className="absolute inset-x-0 bottom-0">
        <Marquee />
      </div>
    </section>
  );
}
