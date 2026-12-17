import FadeIn from "@/components/FadeIn";
import SectionHead from "@/components/SectionHead";
import SpotlightCard from "@/components/SpotlightCard";
import { site } from "@/content/site";

export default function Coaching() {
  const c = site.coaching;
  return (
    <section id="coaching" className="flex items-center bg-paper py-16 md:py-20">
      <div className="mx-auto w-[min(1440px,94%)]">
        <SectionHead eyebrow={c.eyebrow} title={c.title} intro={c.intro} />

        <div className="grid gap-6 md:grid-cols-2">
          {c.cards.map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.15} className="h-full">
              <SpotlightCard className="h-full">
                <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#e9f9e9] to-[#d6f7dc] text-2xl shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  {card.icon}
                </div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold ${
                    card.limited ? "bg-[#fff5d9] text-[#80600c]" : "bg-[#e8f8eb] text-[#16763a]"
                  }`}
                >
                  {card.pill}
                </span>
                <h3 className="mb-2 mt-4 text-2xl font-bold tracking-tight">{card.title}</h3>
                <p className="mb-5 text-muted">{card.body}</p>
                <ul className="mb-6 space-y-2.5">
                  {card.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[#45534a]">
                      <span className="mt-1 grid h-5 w-5 flex-none place-items-center rounded-full bg-green/15 text-[11px] font-black text-green-dark">
                        ✓
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={card.cta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-extrabold text-white no-underline transition-all hover:gap-3 hover:bg-green-dark"
                >
                  {card.cta.label} <span aria-hidden>→</span>
                </a>
              </SpotlightCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
