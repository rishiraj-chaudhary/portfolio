"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark"), []);
  const flip = () => {
    const n = theme === "dark" ? "light" : "dark";
    setTheme(n); document.documentElement.dataset.theme = n;
    try { localStorage.setItem("theme", n); } catch {}
  };
  return (
    <button onClick={flip} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} className="grid size-10 place-items-center rounded-full border hair bg-bg/60 backdrop-blur transition-colors hover:border-accent hover:text-accent">
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
