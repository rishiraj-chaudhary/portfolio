import { profile } from "@/content/data";
import { Reveal, SectionHead } from "./Reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHead n="01" title="About" />
      <div className="grid gap-10 md:grid-cols-[8rem_1fr]">
        <span />
        <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-text/80">
          {profile.about.map((p, i) => <Reveal key={i} delay={i * 0.08}><p className={i === 0 ? "display text-3xl leading-snug text-text sm:text-4xl" : ""}>{p}</p></Reveal>)}
        </div>
      </div>
    </section>
  );
}
