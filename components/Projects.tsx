"use client";
import { useEffect, useRef, useState } from "react";
import { Reorder } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { projects, type Project } from "@/content/data";
import { SectionHead } from "./Reveal";
import { GithubIcon } from "./Icons";
import { track } from "@/lib/analytics";

function Preview({ p }: { p: Project }) {
  // Abstract per-project preview drawn from the real architecture, not a fake screenshot.
  const rows = p.slug === "veil" ? ["claim", "embed", "match", "judge", "score"] : p.slug === "zenova" ? ["mood", "crisis?", "recommend", "resolve", "reflect"] : ["claim", "mutate", "probe", "fuse", "flag"];
  if (p.figure) return (
    <div className="relative h-56 overflow-hidden bg-white">
      <Image src={p.figure.src} alt="" fill sizes="(min-width:1024px) 360px, 90vw" className="object-cover object-left" />
      <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs text-white">Real pilot output</span>
    </div>
  );
  return (
    <div className="relative flex h-full min-h-56 flex-col justify-between overflow-hidden bg-surface2 p-6" aria-hidden="true">
      <div className="flex items-center justify-between font-mono text-xs text-muted"><span>{p.slug}/pipeline</span><span className="size-1.5 rounded-full bg-accent" /></div>
      <ol className="space-y-2 font-mono text-xs">
        {rows.map((r, i) => (
          <li key={r} className="flex items-center gap-3 transition-transform duration-300 group-hover:translate-x-2" style={{ transitionDelay: `${i * 50}ms` }}>
            <span className="w-5 text-muted">{String(i + 1).padStart(2, "0")}</span>
            <span className="h-px flex-1 bg-line group-hover:bg-accent/50" /><span className="text-text/80">{r}</span>
          </li>
        ))}
      </ol>
      <span className="display text-6xl italic text-text/10">{p.name.split(" ")[0]}</span>
    </div>
  );
}

function CaseStudy({ p, onClose, dlg, requestClose }: { p: Project; onClose: () => void; dlg: React.RefObject<HTMLDialogElement | null>; requestClose: () => void }) {
  return (
    <dialog ref={dlg} onClose={onClose} onCancel={(e) => { e.preventDefault(); requestClose(); }} onClick={(e) => e.target === dlg.current && requestClose()} aria-labelledby="cs-title"
      className="case m-auto max-h-[92vh] w-[min(56rem,94vw)] overflow-y-auto overscroll-contain rounded-3xl border hair bg-surface p-0 text-text">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b hair bg-surface/95 px-6 py-4 backdrop-blur">
        <span className="eyebrow">Case study: {p.tag}</span>
        <button onClick={requestClose} aria-label="Close case study" className="grid size-9 place-items-center rounded-full border hair hover:border-accent hover:text-accent"><X size={16} /></button>
      </div>
      <div className="space-y-12 p-6 sm:p-10">
        <header>
          <h3 id="cs-title" className="punch text-5xl sm:text-7xl">{p.name}</h3>
          <p className="mt-4 max-w-2xl text-xl text-text/80">{p.oneLiner}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border hair px-5 py-2 text-sm hover:border-accent hover:text-accent"><GithubIcon size={15} />Source</a>
            {p.live ? <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-medium text-bg">Live demo <ArrowUpRight size={15} /></a> : p.status ? <span className="eyebrow self-center">{p.status}</span> : null}
          </div>
        </header>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hair bg-line sm:grid-cols-4">
          {p.numbers.map((n) => <div key={n.label} className="bg-surface p-5"><dd className="display text-4xl">{n.value}</dd><dt className="eyebrow mt-1">{n.label}</dt></div>)}
        </dl>
        {p.figure && (
          <figure>
            <Image src={p.figure.src} alt={p.figure.alt} width={p.figure.width} height={p.figure.height} sizes="(min-width:896px) 800px, 94vw" className="w-full rounded-2xl border hair bg-white" />
            <figcaption className="eyebrow mt-3">{p.figure.caption}</figcaption>
          </figure>
        )}
        {([["Problem", p.problem], ["What it does", p.what], ["My contribution", p.contribution]] as const).map(([h, b]) => (
          <section key={h} className="grid gap-3 md:grid-cols-[10rem_1fr]"><h4 className="pt-1 text-sm font-medium">{h}</h4><p className="leading-relaxed text-text/85">{b}</p></section>
        ))}
        <section className="grid gap-3 md:grid-cols-[10rem_1fr]"><h4 className="pt-1 text-sm font-medium">Architecture</h4>
          <ul className="space-y-2 text-text/85">{p.architecture.map((a) => <li key={a} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />{a}</li>)}</ul></section>
        <section className="grid gap-3 md:grid-cols-[10rem_1fr]"><h4 className="pt-1 text-sm font-medium">Engineering decisions</h4>
          <div className="space-y-6">{p.decisions.map((d) => <div key={d.title}><h5 className="display text-2xl">{d.title}</h5><p className="mt-1 leading-relaxed text-text/75">{d.body}</p></div>)}</div></section>
        <section className="grid gap-3 md:grid-cols-[10rem_1fr]"><h4 className="pt-1 text-sm font-medium">Stack</h4>
          <div className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="rounded-full border hair px-3 py-1 font-mono text-xs text-text/80">{s}</span>)}</div></section>
        <section className="grid gap-3 md:grid-cols-[10rem_1fr]"><h4 className="pt-1 text-sm font-medium">Known limits</h4>
          <ul className="space-y-2 text-text/70">{p.limits.map((l) => <li key={l} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-muted" />{l}</li>)}</ul></section>
      </div>
    </dialog>
  );
}

export function Projects() {
  const dlg = useRef<HTMLDialogElement>(null);
  const anim = useRef<Animation | null>(null);
  const origin = useRef<DOMRect | null>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const [order, setOrder] = useState<Project[]>(projects);
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px) and (pointer: fine)");
    const set = () => setDesktop(mq.matches);
    set(); mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // The case study grows out of the card you clicked, and shrinks back into it. Reversible mid-flight.
  const show = (p: Project, card: HTMLElement | null) => {
    origin.current = card?.getBoundingClientRect() ?? null;
    track("project_open", { project: p.name });
    setOpen(p);
    requestAnimationFrame(() => {
      const d = dlg.current; if (!d) return;
      d.showModal();
      const o = origin.current;
      if (!o || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = d.getBoundingClientRect();
      const dx = o.left + o.width / 2 - (r.left + r.width / 2), dy = o.top + o.height / 2 - (r.top + r.height / 2);
      anim.current = d.animate(
        [{ transform: `translate(${dx}px, ${dy}px) scale(${o.width / r.width}, ${o.height / r.height})`, opacity: 0.2 }, { transform: "none", opacity: 1 }],
        { duration: 420, easing: "cubic-bezier(.23,1,.32,1)", fill: "both" },
      );
    });
  };
  const requestClose = () => {
    const d = dlg.current, a = anim.current;
    if (!d) return;
    if (!a || !origin.current) { d.close(); return; }
    a.onfinish = null;
    a.updatePlaybackRate(-1.4);
    a.onfinish = () => { a.cancel(); anim.current = null; d.close(); };
  };

  const tilt = ["lg:-rotate-2 lg:translate-y-3", "", "lg:rotate-2 lg:translate-y-3"];
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHead title="Things I built. Pick a card." />
      {desktop && <p className="eyebrow -mt-6 mb-8">Drag the cards to reorder them</p>}
      <Reorder.Group as="ul" axis="x" values={order} onReorder={setOrder} className="grid gap-6 lg:grid-cols-3 lg:gap-5 lg:pt-4">
        {order.map((p, i) => (
          <Reorder.Item as="li" key={p.slug} value={p} dragListener={desktop} whileDrag={{ scale: 1.03, zIndex: 20, cursor: "grabbing" }} transition={{ type: "spring", stiffness: 420, damping: 36 }}
            initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} style={{ cursor: desktop ? "grab" : "auto" }}>
            <article className={`spot group flex h-full flex-col overflow-hidden rounded-3xl border hair bg-surface transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(.23,1,.32,1)] hover:-translate-y-3 hover:rotate-0 hover:border-accent/60 hover:shadow-2xl hover:shadow-black/30 ${tilt[i]}`}>
              <Preview p={p} />
              <div className="flex flex-1 flex-col gap-4 p-6">
                <h3 className="punch text-4xl">{p.name}</h3>
                <p className="eyebrow -mt-2">{p.tag}, {p.year}</p>
                <p className="text-sm leading-relaxed text-text/75">{p.oneLiner}</p>
                <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">{p.stack.slice(0, 4).map((s) => <li key={s} className="rounded-full border hair px-2.5 py-0.5 font-mono text-[0.68rem] text-muted">{s}</li>)}</ul>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                  <button onClick={(e) => show(p, e.currentTarget.closest("article"))} className="inline-flex items-center gap-2 rounded-full bg-text px-4 py-2 text-sm font-medium text-bg">Case study <ArrowUpRight size={14} /></button>
                  <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.name} source code`} className="grid size-9 place-items-center rounded-full border hair text-muted hover:border-accent hover:text-accent"><GithubIcon size={15} /></a>
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border hair px-3 py-2 text-sm text-muted hover:border-accent hover:text-accent">Live <ArrowUpRight size={13} /></a>}
                </div>
              </div>
            </article>
          </Reorder.Item>
        ))}
      </Reorder.Group>
      {open && <CaseStudy p={open} dlg={dlg} requestClose={requestClose} onClose={() => { setOpen(null); anim.current = null; }} />}
    </section>
  );
}
