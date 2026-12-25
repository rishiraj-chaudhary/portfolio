"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// Icon button that grows to reveal its label only while hovered or focused.
export function ExpandLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.a layout href={href} target="_blank" rel="noreferrer" aria-label={label}
      onHoverStart={() => setOpen(true)} onHoverEnd={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
      transition={{ type: "spring", stiffness: 420, damping: 32 }} style={{ borderRadius: 9999 }}
      className="flex h-11 items-center gap-2 border hair px-[0.85rem] text-muted transition-colors hover:border-accent hover:text-accent">
      <motion.span layout="position" className="grid shrink-0 place-items-center">{children}</motion.span>
      <AnimatePresence initial={false}>
        {open && <motion.span key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.18, delay: 0.05 }} className="whitespace-nowrap pr-1 text-sm">{label}</motion.span>}
      </AnimatePresence>
    </motion.a>
  );
}
