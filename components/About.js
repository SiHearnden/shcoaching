import FadeIn from "@/components/FadeIn";
import { site } from "@/content/site";

export default function About() {
  const a = site.about;
  return (
    <section id="about" className="flex items-center bg-soft py-16 md:py-20">
      <div className="mx-auto grid w-[min(1440px,94%)] items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <FadeIn>
          {a.photo ? (
            <img src={a.photo} alt={a.photoHeading} className="h-full min-h-[240px] w-full rounded-3xl object-cover shadow-xl md:min-h-[340px]" />
          ) : (
            <div className="grid min-h-[240px] place-items-center md:min-h-[340px] rounded-3xl bg-[linear-gradient(145deg,#1b3325,#7bba60)] p-8 text-center text-white">
              <div>
                <strong className="text-2xl">{a.photoHeading}</strong>
                <span className="mt-2 block text-sm text-[#e4f2e3]">{a.photoCaption}</span>
              </div>
            </div>
          )}
        </FadeIn>

        <div>
          <FadeIn>
            <div className="text-[0.78rem] font-extrabold uppercase tracking-[0.18em] text-green-dark">
              {a.eyebrow}
            </div>
            <h2 className="mb-4 mt-2 text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[1.1] tracking-[-0.035em]">
              {a.title}
            </h2>
            <p className="text-[1.06rem] text-muted">{a.lead}</p>
            <p className="mt-4 text-muted">{a.body}</p>
          </FadeIn>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {a.values.map((v, i) => (
              <FadeIn key={v.title} delay={0.1 * i}>
                <div className="h-full rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-green hover:shadow-lg">
                  <b className="mb-1 block">{v.title}</b>
                  <span className="text-sm text-muted">{v.text}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
