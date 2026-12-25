"use client";
import { useEffect, useRef } from "react";
import { activity } from "@/content/activity";

// Hero background: the real LeetCode submission calendar, one square per day.
// Squares fade in as a wave; the cursor lights up the squares under it.
const level = (n: number) => (n <= 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 10 ? 3 : 4);

export function ActivityField() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer: coarse)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  const cells = activity.days.map((n, i) => ({ n, lv: level(n), col: Math.floor(i / 7) }));
  return (
    <div className="pointer-events-none absolute inset-x-0 top-20 mx-auto max-w-6xl px-5 sm:px-8" aria-hidden="true">
      <div ref={ref} className="activity relative ml-auto w-full lg:w-[62%]">
      <div className="activity-grid activity-base">
        {cells.map((c, i) => <i key={i} data-l={c.lv} style={{ ["--c" as string]: c.col }} />)}
      </div>
      <div className="activity-grid activity-lit">
        {cells.map((c, i) => <i key={i} data-l={c.lv} />)}
      </div>
      </div>
    </div>
  );
}
