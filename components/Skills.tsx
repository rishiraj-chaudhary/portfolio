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
      <SectionHead n="03" title="Technical expertise" kicker="Expertise" />
      <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
        <div role="tablist" aria-label="Skill categories" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {skills.map((s) => (
            <button key={s.id} role="tab" aria-selected={g === s.id} onClick={() => { setG(s.id); setPick(null); }}
              className={`shrink-0 rounded-xl border px-4 py-3 text-left transition-colors ${g === s.id ? "border-accent/60 bg-surface2 text-text" : "hair text-muted hover:text-text"}`}>
              <span className="block text-sm font-medium">{s.title}</span>
              <span className="eyebrow !text-[0.62rem]">{s.items.length} skills</span>
            </button>
          ))}
        </div>
        <div className="rounded-2xl border hair bg-surface p-6 sm:p-8" role="tabpanel">
          <p className="eyebrow mb-6">{group.note || group.title}</p>
          <div className="flex flex-wrap gap-2.5">
            {group.items.map((i) => (
              <button key={i.name} onMouseEnter={() => setPick(i.name)} onFocus={() => setPick(i.name)} onClick={() => setPick(i.name)}
                className={`rounded-full border px-4 py-2 text-sm transition-all ${item.name === i.name ? "border-accent bg-accent text-bg" : "hair text-text/80 hover:border-accent/60"}`}>{i.name}</button>
            ))}
          </div>
          <div className="mt-8 min-h-24 border-t hair pt-6" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={item.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <p className="eyebrow mb-2">Where I used it</p>
                <p className="display text-2xl sm:text-3xl"><span className="text-accent">{item.name}</span> <span className="text-text/70">· {item.proof}</span></p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
