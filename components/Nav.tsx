"use client";
import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "@/content/data";
import { ThemeToggle } from "./ThemeToggle";

const links = [["about", "About"], ["journey", "Path"], ["expertise", "Skills"], ["projects", "Work"], ["contact", "Contact"]] as const;
const spy = ["about", "journey", "expertise", "projects", "experience", "problem-solving", "github", "contact"];
const owner: Record<string, string> = { experience: "projects", "problem-solving": "projects", github: "projects" };

export function Nav() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    spy.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const top = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", top, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", top); };
  }, []);
  const cur = owner[active] ?? active;
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="display rounded-full border hair bg-bg/60 px-4 py-1.5 text-xl italic backdrop-blur">Rishiraj<span className="text-accent">.</span></a>
        <ThemeToggle />
      </header>
      <nav aria-label="Primary" className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
        <ul className="flex items-center gap-0.5 rounded-full border hair bg-bg/75 p-1.5 backdrop-blur-xl">
          {links.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} aria-current={cur === id ? "true" : undefined}
              className={`relative block rounded-full px-3 py-2 text-[0.8rem] transition-colors sm:px-4 sm:text-sm ${cur === id ? "text-text" : "text-muted hover:text-text"}`}>
              {cur === id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-surface2" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
              <span className="relative">{label}</span></a></li>
          ))}
          <li><a href={profile.resume} download className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-2 text-[0.8rem] font-medium text-bg transition-transform hover:scale-[1.04] sm:px-4 sm:text-sm"><Download size={14} /><span className="hidden min-[430px]:inline">Resume</span></a></li>
        </ul>
      </nav>
    </>
  );
}
