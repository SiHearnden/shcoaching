import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Shared layout for the privacy, cookie and terms pages.
export default function LegalPage({ page }) {
  return (
    <>
      <Header />
      <main className="bg-paper pb-20 pt-32 text-ink md:pt-36">
        <article className="mx-auto w-[min(860px,92%)]">
          <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em]">
            {page.title}
          </h1>
          <p className="mt-3 text-sm text-muted">Last updated: {page.updated}</p>

          <div className="mt-10 grid gap-8">
            {page.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="mb-3 text-xl font-bold">{s.heading}</h2>
                {s.body.split("\n\n").map((para, i) => (
                  <p key={i} className="mb-3 whitespace-pre-line leading-relaxed text-muted">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
