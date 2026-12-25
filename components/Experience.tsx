import { education, achievements, coursework, experience as x, upcoming } from "@/content/data";
import { Reveal, SectionHead } from "./Reveal";
import { OrgLogo } from "./OrgLogo";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHead title="Experience and education" />
      <Reveal>
        <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-3xl border border-accent/40 bg-surface px-7 py-5 sm:px-10">
          <OrgLogo org="godaddy" size={32} />
          <div><p className="eyebrow">{upcoming.status}</p><p className="display text-2xl">{upcoming.org}</p></div>
          <p className="text-accent sm:ml-auto">{upcoming.role}</p>
        </div>
      </Reveal>
      <Reveal>
        <article className="rounded-3xl border hair bg-surface p-7 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="eyebrow">{x.dates}</p><p className="eyebrow">{x.team}</p></div>
          <h3 className="display mt-4 flex items-center gap-4 text-4xl sm:text-5xl"><OrgLogo org="sprinklr" size={44} />{x.org}</h3>
          <p className="mt-1 text-accent">{x.role}</p>
          <p className="mt-6 max-w-3xl text-lg text-text/80">{x.summary}</p>
          <ul className="mt-6 max-w-3xl space-y-3 text-text/75">{x.points.map((p) => <li key={p} className="flex gap-3"><span className="mt-3 h-px w-4 shrink-0 bg-accent" />{p}</li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-2">{x.tech.map((t) => <span key={t} className="rounded-full border hair px-3 py-1 font-mono text-xs text-muted">{t}</span>)}</div>
        </article>
      </Reveal>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Reveal><div className="h-full rounded-3xl border hair p-7 sm:p-9">
          <p className="eyebrow mb-6">Education</p>
          <ol className="space-y-6">{education.map((e) => (
            <li key={e.school} className="grid grid-cols-[1fr_auto] gap-x-4"><div><p className="font-medium">{e.school}</p><p className="text-sm text-muted">{e.course}, {e.period}</p></div><p className="display text-2xl text-accent">{e.score}</p></li>))}</ol>
          <p className="eyebrow mb-3 mt-8">Relevant coursework</p>
          <div className="flex flex-wrap gap-2">{coursework.map((c) => <span key={c} className="rounded-full border hair px-3 py-1 text-xs text-muted">{c}</span>)}</div>
        </div></Reveal>
        <Reveal delay={0.08}><div className="h-full rounded-3xl border hair p-7 sm:p-9">
          <p className="eyebrow mb-6">Achievements</p>
          <ul className="space-y-5">{achievements.map((a) => (
            <li key={a.title}><p className="font-medium">{a.title}</p><p className="text-sm text-muted">{a.meta}{a.body && `. ${a.body}`}</p></li>))}</ul>
        </div></Reveal>
      </div>
    </section>
  );
}
