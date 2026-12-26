import { ArrowUpRight, Download, Mail } from "lucide-react";
import { profile } from "@/content/data";
import { Reveal } from "./Reveal";
import { Magnetic } from "./Magnetic";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { OrgLogo } from "./OrgLogo";
import { AnalyticsSettingsButton } from "./Analytics";

export function Contact() {
  const row = "group flex items-center justify-between gap-4 border-t hair py-5 transition-colors hover:text-accent";
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-32 pt-28 sm:px-8">
      <Reveal>
        <h2 id="contact-title" className="punch text-[clamp(2.6rem,8vw,6rem)] leading-[0.95]">Let&rsquo;s build something<br /><span className="display italic text-muted">worth evaluating.</span></h2>
        <div className="mt-10"><Magnetic><a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent("Hello from your portfolio")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-medium text-bg"><Mail size={18} />{profile.email}</a></Magnetic></div>
      </Reveal>
      <Reveal delay={0.1} className="mt-16 max-w-xl">
        <a className={row} href={profile.linkedin} target="_blank" rel="noreferrer"><span className="flex items-center gap-3"><LinkedinIcon size={18} />LinkedIn</span><ArrowUpRight size={16} /></a>
        <a className={row} href={profile.github} target="_blank" rel="noreferrer"><span className="flex items-center gap-3"><GithubIcon size={18} />GitHub</span><ArrowUpRight size={16} /></a>
        <a className={row} href={profile.leetcode} target="_blank" rel="noreferrer"><span className="flex items-center gap-3"><OrgLogo org="leetcode" size={18} />LeetCode</span><ArrowUpRight size={16} /></a>
        <a className={`${row} border-b`} href={profile.resume} download><span className="flex items-center gap-3"><Download size={18} />Resume (PDF)</span><ArrowUpRight size={16} /></a>
      </Reveal>
      <footer className="mt-24 flex flex-wrap justify-between gap-3 border-t hair pt-6 text-sm text-muted"><span>© 2026 {profile.fullName}</span><span className="flex flex-wrap gap-x-5 gap-y-1"><span>{profile.location}, built with Next.js</span><AnalyticsSettingsButton /></span></footer>
    </section>
  );
}
