"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { projects, type Project } from "@/content/data";
import { Reveal, SectionHead } from "./Reveal";
import { GithubIcon } from "./Icons";

function Preview({ p }: { p: Project }) {
  // Abstract per-project preview drawn from the real architecture, not a fake screenshot.
  const rows = p.slug === "veil" ? ["claim", "embed", "match", "judge", "score"] : p.slug === "zenova" ? ["mood", "crisis?", "recommend", "resolve", "reflect"] : ["claim", "mutate", "probe", "fuse", "flag"];
  if (p.figure) return (
    <div className="relative h-56 overflow-hidden bg-white">
      <Image src={p.figure.src} alt="" fill sizes="(min-width:1024px) 360px, 90vw" className="object-cover object-left transition-transform duration-500 ease-[cubic-bezier(.23,1,.32,1)] group-hover:scale-105" />
      <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 font-mono text-xs text-white">real pilot output</span>
    </div>
  );
  return (
    <div className="relative flex h-full min-h-56 flex-col justify-between overflow-hidden bg-surface2 p-6" aria-hidden="true">
      <div className="flex items-center justify-between font-mono text-xs text-muted"><span>{p.slug}/pipeline</span><span className="size-1.5 rounded-full bg-accent" /></div>
      <ol className="space-y-2 font-mono text-xs">
        {rows.map((r, i) => (
          <li key={r} className="flex items-center gap-3 transition-all duration-500 group-hover:translate-x-2" style={{ transitionDelay: `${i * 50}ms` }}>
            <span className="w-5 text-muted">{String(i + 1).padStart(2, "0")}</span>
            <span className="h-px flex-1 bg-line group-hover:bg-accent/50" /><span className="text-text/80">{r}</span>
          </li>
        ))}
      </ol>
      <span className="display text-6xl italic text-text/10">{p.name.split(" ")[0]}</span>
    </div>
  );
}

function CaseStudy({ p, onClose, dlg }: { p: Project; onClose: () => void; dlg: React.RefObject<HTMLDialogElement | null> }) {
  return (
    <dialog ref={dlg} onClose={onClose} onClick={(e) => e.target === dlg.current && dlg.current?.close()} aria-labelledby="cs-title"
      className="case m-auto max-h-[92vh] w-[min(56rem,94vw)] overflow-y-auto overscroll-contain rounded-3xl border hair bg-surface p-0 text-text">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b hair bg-surface/95 px-6 py-4 backdrop-blur">
        <span className="eyebrow">Case study · {p.tag}</span>
        <button onClick={() => dlg.current?.close()} aria-label="Close case study" className="grid size-9 place-items-center rounded-full border hair hover:border-accent hover:text-accent"><X size={16} /></button>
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
          <section key={h} className="grid gap-3 md:grid-cols-[10rem_1fr]"><h4 className="eyebrow pt-1">{h}</h4><p className="leading-relaxed text-text/85">{b}</p></section>
        ))}
        <section className="grid gap-3 md:grid-cols-[10rem_1fr]"><h4 className="eyebrow pt-1">Architecture</h4>
          <ul className="space-y-2 text-text/85">{p.architecture.map((a) => <li key={a} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />{a}</li>)}</ul></section>
        <section className="grid gap-3 md:grid-cols-[10rem_1fr]"><h4 className="eyebrow pt-1">Engineering decisions</h4>
          <div className="space-y-6">{p.decisions.map((d) => <div key={d.title}><h5 className="display text-2xl">{d.title}</h5><p className="mt-1 leading-relaxed text-text/75">{d.body}</p></div>)}</div></section>
        <section className="grid gap-3 md:grid-cols-[10rem_1fr]"><h4 className="eyebrow pt-1">Stack</h4>
          <div className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="rounded-full border hair px-3 py-1 font-mono text-xs text-text/80">{s}</span>)}</div></section>
        <section className="grid gap-3 md:grid-cols-[10rem_1fr]"><h4 className="eyebrow pt-1">Known limits</h4>
          <ul className="space-y-2 text-text/70">{p.limits.map((l) => <li key={l} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-muted" />{l}</li>)}</ul></section>
      </div>
    </dialog>
  );
}

export function Projects() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const show = (p: Project) => { setOpen(p); requestAnimationFrame(() => dlg.current?.showModal()); };
  const tilt = ["lg:-rotate-2 lg:translate-y-3", "", "lg:rotate-2 lg:translate-y-3"];
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHead title="Things I built. Pick a card." />
      <ul className="grid gap-6 lg:grid-cols-3 lg:gap-5 lg:pt-4">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 0.08}>
            <article className={`group flex h-full flex-col overflow-hidden rounded-3xl border hair bg-surface transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(.23,1,.32,1)] hover:-translate-y-3 hover:rotate-0 hover:border-accent/60 hover:shadow-2xl hover:shadow-black/30 ${tilt[i]}`}>
              <Preview p={p} />
              <div className="flex flex-1 flex-col gap-4 p-6">
                <h3 className="punch text-4xl">{p.name}</h3>
                <p className="eyebrow -mt-2">{p.tag} · {p.year}</p>
                <p className="text-sm leading-relaxed text-text/75">{p.oneLiner}</p>
                <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">{p.stack.slice(0, 4).map((s) => <li key={s} className="rounded-full border hair px-2.5 py-0.5 font-mono text-[0.68rem] text-muted">{s}</li>)}</ul>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                  <button onClick={() => show(p)} className="inline-flex items-center gap-2 rounded-full bg-text px-4 py-2 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5">Case study <ArrowUpRight size={14} /></button>
                  <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.name} source code`} className="grid size-9 place-items-center rounded-full border hair text-muted hover:border-accent hover:text-accent"><GithubIcon size={15} /></a>
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border hair px-3 py-2 text-sm text-muted hover:border-accent hover:text-accent">Live <ArrowUpRight size={13} /></a>}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
      {open && <CaseStudy p={open} dlg={dlg} onClose={() => setOpen(null)} />}
    </section>
  );
}
