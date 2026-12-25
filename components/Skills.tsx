"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { skills } from "@/content/data";
import { SectionHead } from "./Reveal";

export function Skills() {
  const [g, setG] = useState(skills[4].id);
  const [pick, setPick] = useState<string | null>(null);
  const group = skills.find((s) => s.id === g)!;
  const item = group.items.find((i) => i.name === pick) ?? group.items[0];
  return (
    <section id="expertise" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHead title="What I work with, and where" />
      <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
        <div role="group" aria-label="Skill categories" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {skills.map((s) => (
            <button key={s.id} aria-pressed={g === s.id} onClick={() => { setG(s.id); setPick(null); }}
              className={`relative shrink-0 rounded-xl border px-4 py-3 text-left transition-colors ${g === s.id ? "border-accent/60 text-text" : "hair text-muted hover:text-text"}`}>
              {g === s.id && <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-xl bg-surface2" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
              <span className="relative block text-sm font-medium">{s.title}</span>
              <span className="eyebrow relative">{s.items.length} skills</span>
            </button>
          ))}
        </div>
        <div className="spot rounded-2xl border hair bg-surface p-6 sm:p-8">
          <p className="eyebrow mb-6">{group.note || group.title}</p>
          <div className="flex flex-wrap gap-2.5">
            {group.items.map((i) => (
              <button key={i.name} onMouseEnter={() => setPick(i.name)} onFocus={() => setPick(i.name)} onClick={() => setPick(i.name)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${item.name === i.name ? "border-accent bg-accent text-bg" : "hair text-text/80 hover:border-accent/60"}`}>{i.name}</button>
            ))}
          </div>
          <div className="mt-8 min-h-36 border-t hair pt-6" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={item.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <p className="eyebrow mb-2">Where I used it</p>
                <p className="display text-2xl sm:text-3xl"><span className="text-accent">{item.name}</span> <span className="text-text/70">{item.proof}</span></p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
