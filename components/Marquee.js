import { m } from "framer-motion";
import { site } from "@/content/site";

// Endlessly scrolling strip of keywords. Items come from content/site.js (marquee).
export default function Marquee() {
  const items = [...site.marquee, ...site.marquee];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-dark py-5 text-white">
      <m.div
        className="flex w-max gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        {items.map((text, i) => (
          <span key={i} className="flex items-center gap-10 text-lg font-bold uppercase tracking-[0.2em] text-white/80">
            {text}
            <span className="h-2 w-2 rounded-full bg-lime" />
          </span>
        ))}
      </m.div>
    </div>
  );
}
