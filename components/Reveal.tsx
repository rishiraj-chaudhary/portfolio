"use client";
import { motion, useReducedMotion } from "motion/react";

export function Reveal({ children, delay = 0, className, as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M className={className} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}>
      {children}
    </M>
  );
}

export function SectionHead({ title }: { title: string }) {
  return (
    <Reveal className="mb-12 max-w-4xl">
      <h2 className="punch text-4xl sm:text-5xl md:text-6xl">{title}</h2>
    </Reveal>
  );
}
