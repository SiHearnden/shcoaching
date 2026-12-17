"use client";

import { useRef } from "react";

// Card with a soft glow that follows the mouse, plus a gentle lift on hover.
export default function SpotlightCard({ children, className = "" }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-[24px] border border-line bg-white p-6 shadow-[0_10px_30px_#183b2410] transition-all duration-300 hover:-translate-y-1.5 hover:border-green/40 hover:shadow-[0_24px_50px_#25c75b29] md:p-8 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: "radial-gradient(360px circle at var(--x, 50%) var(--y, 50%), rgba(201,243,41,0.25), transparent 60%)",
        }}
      />
      <div className="relative">{children}</div>
    </article>
  );
}
