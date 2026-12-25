import { ArrowUpRight } from "lucide-react";
import { leetcode as lc, profile } from "@/content/data";
import { Reveal, SectionHead } from "./Reveal";
import { CountUp } from "./CountUp";
import { TopicList } from "./TopicList";
import { OrgLogo } from "./OrgLogo";

export function ProblemSolving() {
  const seg = [["Easy", lc.easy, "var(--muted)"], ["Medium", lc.medium, "var(--accent)"], ["Hard", lc.hard, "var(--text)"]] as const;
  return (
    <section id="problem-solving" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHead title="Algorithms, daily" />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal><div className="spot h-full rounded-3xl border hair bg-surface p-7 sm:p-9">
          <p className="eyebrow flex items-center gap-2"><OrgLogo org="leetcode" size={18} />LeetCode, @rishiraj617</p>
          <p className="display mt-4 text-[5.5rem] leading-none sm:text-8xl"><CountUp value={lc.total.toLocaleString("en-US")} /></p>
          <p className="mt-2 text-muted">problems solved since {lc.since}</p>
          <div className="mt-8 flex h-2 overflow-hidden rounded-full bg-line" role="img" aria-label={`Easy ${lc.easy}, medium ${lc.medium}, hard ${lc.hard}`}>
            {seg.map(([n, v, c]) => <div key={n} style={{ width: `${(v / lc.total) * 100}%`, background: c }} />)}
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">{seg.map(([n, v, c]) => <div key={n}><dt className="flex items-center gap-2 text-muted"><i className="size-2 rounded-full" style={{ background: c }} />{n}</dt><dd className="display text-3xl">{v}</dd></div>)}</dl>
          <dl className="mt-8 grid grid-cols-3 gap-3 border-t hair pt-6 text-sm">
            <div><dt className="text-muted">Global rank</dt><dd className="display text-2xl">#{lc.rank.toLocaleString()}</dd></div>
            <div><dt className="text-muted">Current streak</dt><dd className="display text-2xl">{lc.streak} days</dd></div>
            <div><dt className="text-muted">Active days</dt><dd className="display text-2xl">{lc.activeDays}</dd></div>
          </dl>
          <a href={profile.leetcode} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm text-muted hover:text-accent">View profile <ArrowUpRight size={14} /></a>
          <p className="eyebrow mt-4">Snapshot {lc.asOf}, no contest rating on this account</p>
        </div></Reveal>
        <Reveal delay={0.08}><div className="spot h-full rounded-3xl border hair p-7 sm:p-9"><TopicList topics={lc.topics} /></div></Reveal>
      </div>
    </section>
  );
}
