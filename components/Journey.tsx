"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { journey } from "@/content/data";
import { Reveal, SectionHead } from "./Reveal";
import { OrgLogo } from "./OrgLogo";

export function Journey() {
  const [i, setI] = useState(journey.length - 1);
  const [dir, setDir] = useState(1);
  const track = useRef<HTMLUListElement>(null);
  const center = (k: number, smooth: boolean) => {
    const t = track.current; const el = t?.children[k] as HTMLElement | undefined;
    if (t && el) t.scrollTo({ left: el.offsetLeft - t.clientWidth / 2 + el.offsetWidth / 2, behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
  };
  const go = (n: number) => { const k = Math.max(0, Math.min(journey.length - 1, n)); if (k === i) return; setDir(k > i ? 1 : -1); setI(k); center(k, true); };
  useEffect(() => center(i, false), []); // eslint-disable-line react-hooks/exhaustive-deps
  const s = journey[i];
  return (
    <section id="journey" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHead title="Eleven stops, one direction." />
      <Reveal>
        <div className="relative rounded-3xl border hair bg-surface py-10">
          <ul ref={track} className="relative flex snap-x snap-mandatory overflow-x-auto px-[calc(50%-4.5rem)] pb-4 pt-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Journey stops">
            {journey.map((j, n) => (
              <li key={j.year + j.title} className="relative w-36 shrink-0 snap-center before:absolute before:inset-x-0 before:top-[15px] before:-z-0 before:border-t before:border-dashed before:border-line">
                <button onClick={() => go(n)} aria-pressed={n === i} aria-label={`${j.year}: ${j.title}`} className="group relative z-10 flex w-full flex-col items-center gap-3 outline-offset-4">
                  <span className={`transition-transform duration-300 ${n === i ? "-translate-y-3 scale-125 text-accent" : "text-muted group-hover:-translate-y-1.5 group-hover:text-text"}`}><MapPin size={30} fill={n === i ? "currentColor" : "none"} strokeWidth={1.6} /></span>
                  <span className={`font-mono text-xs ${n === i ? "text-text" : "text-muted"}`}>{j.year}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mx-6 mt-4 grid gap-6 border-t hair pt-8 sm:mx-10 md:grid-cols-[1fr_auto] md:items-end" aria-live="polite">
            <div className="relative min-h-44 max-w-2xl overflow-hidden">
              <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                <motion.div key={i} custom={dir}
                  variants={{ enter: (d: number) => ({ opacity: 0, x: 48 * d }), center: { opacity: 1, x: 0 }, exit: (d: number) => ({ opacity: 0, x: -48 * d }) }}
                  initial="enter" animate="center" exit="exit" transition={{ type: "spring", stiffness: 380, damping: 36 }}>
                  <h3 className="punch flex items-center gap-3 text-3xl sm:text-4xl">{s.org && <OrgLogo org={s.org} size={32} className="shrink-0" />}{s.title}</h3>
                  <p className="eyebrow mt-2">{s.year}, {s.tag}</p>
                  <p className="mt-3 text-lg text-text/75">{s.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex gap-2">
              <button onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous stop" className="grid size-11 place-items-center rounded-full border hair hover:border-accent hover:text-accent disabled:opacity-30"><ArrowLeft size={16} /></button>
              <button onClick={() => go(i + 1)} disabled={i === journey.length - 1} aria-label="Next stop" className="grid size-11 place-items-center rounded-full border hair hover:border-accent hover:text-accent disabled:opacity-30"><ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
