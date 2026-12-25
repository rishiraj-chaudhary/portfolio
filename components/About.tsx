import Image from "next/image";
import { MapPin } from "lucide-react";
import { profile } from "@/content/data";
import { Reveal, SectionHead } from "./Reveal";
import { OrgLogo } from "./OrgLogo";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHead title="About" />
      <div className="grid gap-10 md:grid-cols-[15rem_1fr] md:gap-14">
        <Reveal>
          <div className="md:sticky md:top-24">
          <aside className="spot flex items-center gap-5 rounded-3xl border hair bg-surface p-5 md:flex-col md:items-start md:gap-4">
            <Image src="/avatar.webp" alt="Photo of Rishiraj: curly dark hair, glasses and a blue and beige checked shirt, in front of an orange and white curved wall" width={640} height={853} priority sizes="(min-width:768px) 200px, 112px" className="h-auto w-28 shrink-0 rounded-2xl md:w-full" />
            <div>
              <p className="punch text-2xl">{profile.fullName}</p>
              <p className="mt-1 text-sm text-muted">B.Tech CSAI, NSUT</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-text/80"><OrgLogo org="godaddy" size={16} />Joining GoDaddy as an intern</p>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted"><OrgLogo org="sprinklr" size={16} />Sprinklr intern, summer 2026</p>
              <p className="mt-3 flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} />{profile.location}</p>
            </div>
          </aside>
          </div>
        </Reveal>
        <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-text/80">
          {profile.about.map((p, i) => <Reveal key={i} delay={i * 0.08}><p className={i === 0 ? "display text-3xl leading-snug text-text sm:text-4xl" : ""}>{p}</p></Reveal>)}
        </div>
      </div>
    </section>
  );
}
