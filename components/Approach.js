"use client";

import { m } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import SectionHead from "@/components/SectionHead";
import { site } from "@/content/site";

export default function Approach() {
  const a = site.approach;
  return (
    <section id="approach" className="flex items-center bg-paper py-16 md:py-20">
      <div className="mx-auto w-[min(1440px,94%)]">
        <SectionHead eyebrow={a.eyebrow} title={a.title} intro={a.intro} />

        {/* timeline: the line draws itself as you scroll */}
        <div className="relative grid gap-6 md:grid-cols-3 md:gap-8">
          <div className="absolute left-0 right-0 top-7 hidden h-px overflow-hidden md:block">
            <m.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="h-full origin-left bg-gradient-to-r from-green via-lime to-green"
            />
          </div>

          {a.steps.map((s, i) => (
            <FadeIn key={s.num} delay={i * 0.2}>
              <div className="group relative h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_#25c75b26]">
                <div className="relative mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-green to-lime text-lg font-black text-[#102016] shadow-[0_8px_22px_#25c75b40] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  {s.num}
                </div>
                <h3 className="mb-2 text-xl font-bold">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3} className="mt-8 flex flex-wrap gap-3">
          {a.tools.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:border-green hover:text-green-dark hover:shadow-md"
            >
              {t}
            </span>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
