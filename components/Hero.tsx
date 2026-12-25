"use client";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import { profile, stats } from "@/content/data";
import { confetti } from "@/lib/confetti";
import { ClaimGraph } from "./ClaimGraph";
import { GithubIcon, LinkedinIcon } from "./Icons";

export function Hero() {
  const reduce = useReducedMotion();
  const t = (d: number) => reduce ? {} : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: 0.8 + d, ease: [0.2, 0.8, 0.2, 1] as const } };
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-10 pt-32 sm:px-8">
      <ClaimGraph />
      <div className="relative mx-auto w-full max-w-6xl">
        <h1 className="text-[clamp(2.6rem,7vw,6rem)] leading-[0.95]">
          <motion.span {...t(0.1)} className="punch block">{profile.headline[0]}</motion.span>
          <motion.span {...t(0.2)} className="display block italic text-muted">{profile.headline[1]}</motion.span>
        </h1>
        <motion.p {...t(0.35)} className="mt-10 max-w-2xl text-lg leading-relaxed text-text/80">{profile.intro}</motion.p>
        <motion.div {...t(0.45)} className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#projects" onClick={(e) => confetti(e.clientX, e.clientY)} className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5">View projects <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" /></a>
          <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full border hair px-6 py-3 text-sm transition-colors hover:border-accent hover:text-accent"><Download size={16} />Resume</a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-full border hair text-muted transition-colors hover:border-accent hover:text-accent"><GithubIcon size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border hair text-muted transition-colors hover:border-accent hover:text-accent"><LinkedinIcon size={18} /></a>
        </motion.div>
        <motion.dl {...t(0.55)} className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t hair pt-6">
          {stats.map((s) => (
            <div key={s.label} className="flex items-baseline gap-2.5">
              <dd className="order-1 text-2xl font-semibold tracking-tight">{s.value}</dd>
              <dt className="order-2 text-sm text-muted">{s.label}</dt>
            </div>
          ))}
        </motion.dl>
        <p className="eyebrow mt-6">Move your cursor: the background is a claim graph.</p>
      </div>
    </section>
  );
}
