"use client";
import { useState } from "react";
import { motion } from "motion/react";

type T = { name: string; n: number };

// Rows re-sort with a spring so you can watch each one move.
export function TopicList({ topics }: { topics: T[] }) {
  const [by, setBy] = useState<"n" | "name">("n");
  const max = Math.max(...topics.map((t) => t.n));
  const list = [...topics].sort((a, b) => (by === "n" ? b.n - a.n : a.name.localeCompare(b.name)));
  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="eyebrow">Problems solved by topic</p>
        <div className="flex rounded-full border hair p-0.5 text-sm" role="group" aria-label="Sort topics">
          {([["n", "Most solved"], ["name", "A to Z"]] as const).map(([k, l]) => (
            <button key={k} aria-pressed={by === k} onClick={() => setBy(k)} className="relative rounded-full px-3 py-1 text-muted aria-pressed:text-bg">
              {by === k && <motion.span layoutId="sort-pill" className="absolute inset-0 rounded-full bg-text" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
              <span className="relative">{l}</span>
            </button>
          ))}
        </div>
      </div>
      <ul className="space-y-3">
        {list.map((t) => (
          <motion.li key={t.name} layout transition={{ type: "spring", stiffness: 420, damping: 38 }} className="grid grid-cols-[8.5rem_1fr_2.5rem] items-center gap-3 text-sm">
            <span className="text-text/80">{t.name}</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-line"><span className="block h-full origin-left rounded-full bg-accent/80" style={{ width: `${(t.n / max) * 100}%` }} /></span>
            <span className="text-right font-mono text-xs text-muted">{t.n}</span>
          </motion.li>
        ))}
      </ul>
    </>
  );
}
