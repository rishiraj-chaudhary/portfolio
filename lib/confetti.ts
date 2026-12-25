// Tiny confetti burst. No-op under prefers-reduced-motion.
export function confetti(x = innerWidth / 2, y = innerHeight / 2) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas");
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90";
  const dpr = Math.min(devicePixelRatio || 1, 2);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  document.body.appendChild(c);
  const ctx = c.getContext("2d")!; ctx.scale(dpr, dpr);
  const cols = ["#e9a23b", "#ece8de", "#6aa6ff", "#ff6b5b", "#7bd88f"];
  const ps = Array.from({ length: 70 }, () => {
    const a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 8;
    return { x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, w: 5 + Math.random() * 5, h: 3 + Math.random() * 4, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: cols[(Math.random() * cols.length) | 0] };
  });
  let t = 0;
  const tick = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight); t++;
    for (const p of ps) { p.vy += 0.28; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.max(0, 1 - t / 90); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); }
    if (t < 90) requestAnimationFrame(tick); else c.remove();
  };
  tick();
}
