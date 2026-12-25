"use client";
import { Moon, Sun } from "lucide-react";

// Theme lives on <html data-theme>; CSS swaps the icon, so no state or effect is needed.
export function ThemeToggle() {
  const flip = () => {
    const root = document.documentElement;
    const n = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = n;
    try { localStorage.setItem("theme", n); } catch {}
  };
  return (
    <button onClick={flip} aria-label="Toggle light and dark theme" className="relative grid size-11 place-items-center rounded-full border hair bg-bg/60 backdrop-blur transition-colors hover:border-accent hover:text-accent">
      <Sun size={16} className="theme-icon-dark" /><Moon size={16} className="theme-icon-light" />
    </button>
  );
}
