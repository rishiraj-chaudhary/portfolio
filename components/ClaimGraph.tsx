"use client";
import { useEffect, useRef } from "react";

// Signature element: a faint claim graph. Nodes drift; the cursor "challenges" nearby
// nodes, which flare amber and pull their edges tight, then relax back. Decorative only.
export function ClaimGraph() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, running = true;
    const mouse = { x: -999, y: -999 };
    type N = { x: number; y: number; vx: number; vy: number; heat: number };
    let nodes: N[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const r = c.getBoundingClientRect(); w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, Math.max(26, (w * h) / 18000)));
      nodes = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18, heat: 0 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cs = getComputedStyle(document.documentElement); const T = cs.getPropertyValue("--rgb-text"), A = cs.getPropertyValue("--rgb-accent");
      for (const n of nodes) {
        if (!reduce) { n.x += n.vx; n.y += n.vy; if (n.x < 0 || n.x > w) n.vx *= -1; if (n.y < 0 || n.y > h) n.vy *= -1; }
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        n.heat += ((d < 140 ? 1 - d / 140 : 0) - n.heat) * 0.08;
      }
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j]; const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 150) {
          const heat = Math.max(a.heat, b.heat);
          ctx.strokeStyle = heat > 0.05 ? `rgba(${A},${(1 - d / 150) * (0.15 + heat * 0.7)})` : `rgba(${T},${(1 - d / 150) * 0.12})`;
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = n.heat > 0.05 ? `rgba(${A},${0.35 + n.heat * 0.65})` : `rgba(${T},0.28)`;
        ctx.beginPath(); ctx.arc(n.x, n.y, 1.6 + n.heat * 2.4, 0, Math.PI * 2); ctx.fill();
      }
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = mouse.y = -999; };
    const io = new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } });
    resize(); draw(); io.observe(c);
    window.addEventListener("resize", resize); window.addEventListener("pointermove", move, { passive: true }); document.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_80%_70%_at_60%_40%,black,transparent)]" />;
}
