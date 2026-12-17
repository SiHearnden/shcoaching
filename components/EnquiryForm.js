"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { site } from "@/content/site";

// Builds a pre-filled email to Simon. Nothing is sent by the website itself:
// the visitor's email app opens with the details ready to send.
export default function EnquiryForm() {
  const f = site.contact.form;
  const [values, setValues] = useState({ name: "", email: "", discipline: f.disciplines[0], goals: "" });
  const [touched, setTouched] = useState(false);

  const update = (key) => (e) => setValues({ ...values, [key]: e.target.value });
  const valid = values.name.trim() && /\S+@\S+\.\S+/.test(values.email) && values.goals.trim();

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    const subject = `${f.subjectPrefix}: ${values.discipline}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Discipline: ${values.discipline}`,
      "",
      "My goals and background:",
      values.goals,
    ].join("\n");
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const input =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-lime focus:bg-white/10 focus:ring-2 focus:ring-lime/30";

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-white/80">Name</span>
          <input className={input} value={values.name} onChange={update("name")} placeholder="Your name" />
          {touched && !values.name.trim() && <span className="mt-1 block text-xs text-red-300">Please add your name</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-white/80">Email</span>
          <input className={input} type="email" value={values.email} onChange={update("email")} placeholder="you@example.com" />
          {touched && !/\S+@\S+\.\S+/.test(values.email) && <span className="mt-1 block text-xs text-red-300">Please add a valid email</span>}
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-white/80">I'm interested in</span>
        <select className={input} value={values.discipline} onChange={update("discipline")}>
          {f.disciplines.map((d) => (
            <option key={d} value={d} className="text-ink">
              {d}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-white/80">Goals and background</span>
        <textarea rows={4} className={input} value={values.goals} onChange={update("goals")} placeholder="Your current training, race goals, availability..." />
        {touched && !values.goals.trim() && <span className="mt-1 block text-xs text-red-300">Tell me a little about your goals</span>}
      </label>

      <m.button
        type="submit"
        initial="rest"
        whileHover="hover"
        whileTap={{ scale: 0.97 }}
        variants={{ rest: { scale: 1 }, hover: { scale: 1.03 } }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        className="relative w-full overflow-hidden rounded-full bg-gradient-to-r from-green to-lime px-6 py-3.5 font-extrabold text-[#102016] shadow-[0_8px_22px_#25c75b2b]"
      >
        <span className="relative z-10">{site.contact.buttonLabel}</span>
        <m.span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent"
          style={{ skewX: -20 }}
          variants={{
            rest: { x: "-120%", transition: { duration: 0 } },
            hover: { x: "260%", transition: { duration: 0.8, ease: "easeOut" } },
          }}
        />
      </m.button>
      <p className="text-center text-xs text-white/50">{f.note}</p>
    </form>
  );
}
