import FadeIn from "@/components/FadeIn";
import EnquiryForm from "@/components/EnquiryForm";
import { site } from "@/content/site";

export default function Contact() {
  const c = site.contact;
  return (
    <section id="contact" className="relative overflow-hidden bg-deep py-16 text-white md:py-24">
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-green/15 blur-3xl animate-float" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-lime/10 blur-3xl animate-float [animation-delay:3s]" />

      <div className="relative mx-auto grid w-[min(1120px,92%)] items-start gap-12 md:grid-cols-2">
        <FadeIn>
          <span className="inline-block rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-lime">
            {c.eyebrow}
          </span>
          <h2 className="mb-5 mt-4 text-[clamp(2.1rem,3.5vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
            {c.title}
          </h2>
          <p className="mb-4 text-lg text-[#d2dfd5]">{c.intro}</p>
          <p className="mb-8 text-[#d2dfd5]">
            <strong className="text-white">Coaching prices:</strong> {c.pricing}
          </p>

          <div className="space-y-4">
            <a href={`mailto:${c.email}`} className="group flex items-center gap-4 no-underline">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-lime transition group-hover:scale-110 group-hover:bg-lime group-hover:text-[#102016]">
                ✉
              </span>
              <span>
                <span className="block text-xs uppercase tracking-widest text-white/50">Email</span>
                <span className="font-semibold text-white group-hover:text-lime">{c.email}</span>
              </span>
            </a>
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-lime">◎</span>
              <span>
                <span className="block text-xs uppercase tracking-widest text-white/50">Instagram</span>
                {c.instagram.url ? (
                  <a href={c.instagram.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-lime">
                    Follow along
                  </a>
                ) : (
                  <span className="text-sm text-white/60">{c.instagram.label}</span>
                )}
              </span>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl md:p-8">
            <h3 className="mb-1 text-xl font-bold">{c.boxTitle}</h3>
            <p className="mb-6 text-sm text-[#d3dfd6]">{c.boxText}</p>
            <EnquiryForm />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
