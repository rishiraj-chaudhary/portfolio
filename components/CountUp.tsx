"use client";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

// "2,241" -> counts 0 to 2241 when scrolled into view. "8.6", "1st", "11" work too. Final text is in the HTML.
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    const m = value.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
    if (!inView || reduce || !m || !ref.current) return;
    const target = parseFloat(m[1].replace(/,/g, "")), decimals = (m[1].split(".")[1] ?? "").length, comma = m[1].includes(",");
    const fmt = (n: number) => (comma ? n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : n.toFixed(decimals)) + m[2];
    const c = animate(0, target, { duration: 1.4, ease: [0.23, 1, 0.32, 1], onUpdate: (v) => { if (ref.current) ref.current.textContent = fmt(v); } });
    return () => c.stop();
  }, [inView, reduce, value]);
  return <span ref={ref} className={className}>{value}</span>;
}
