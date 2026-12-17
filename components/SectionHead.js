import FadeIn from "@/components/FadeIn";

// Shared heading block used by most sections.
export default function SectionHead({ eyebrow, title, intro, dark = false, center = false }) {
  return (
    <FadeIn className={`mb-8 max-w-2xl md:mb-10 ${center ? "mx-auto text-center" : ""}`}>
      <div className="text-[0.78rem] font-extrabold uppercase tracking-[0.18em] text-green-dark">
        {eyebrow}
      </div>
      <h2
        className={`mb-4 mt-2 text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[1.1] tracking-[-0.035em] ${
          dark ? "text-white" : ""
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`text-[1.06rem] ${dark ? "text-[#d2dfd5]" : "text-muted"}`}>{intro}</p>
      )}
    </FadeIn>
  );
}
