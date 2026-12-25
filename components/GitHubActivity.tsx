import { ArrowUpRight } from "lucide-react";
import { githubFallback, profile, projects } from "@/content/data";
import { Reveal, SectionHead } from "./Reveal";

type Repo = { name: string; description: string | null; language: string | null; pushed_at: string; html_url: string; fork: boolean };

// Scratch/demo repos hidden from the showcase list (still counted in the total).
const HIDE = new Set(["temp", "Delta-Repo", "Delta-Demo", "PROJECT-2"]);

async function load() {
  try {
    const h = { Accept: "application/vnd.github+json" };
    const rs = await fetch("https://api.github.com/users/rishiraj-chaudhary/repos?per_page=100&sort=pushed", { headers: h, next: { revalidate: 3600 } });
    if (!rs.ok) throw new Error(String(rs.status));
    const repos: Repo[] = (await rs.json()).filter((r: Repo) => !r.fork);
    const langs: Record<string, number> = {};
    await Promise.all(projects.map(async (p) => {
      const r = await fetch(`https://api.github.com/repos/${p.github.split("github.com/")[1]}/languages`, { headers: h, next: { revalidate: 3600 } });
      if (r.ok) for (const [k, v] of Object.entries((await r.json()) as Record<string, number>)) langs[k] = (langs[k] ?? 0) + v;
    }));
    return { live: true, count: repos.length, langs: Object.keys(langs).length ? langs : githubFallback.languages, repos: repos.filter((r) => !HIDE.has(r.name)).slice(0, 6) };
  } catch { return { live: false, count: githubFallback.publicRepos, langs: githubFallback.languages, repos: [] as Repo[] }; }
}

export async function GitHubActivity() {
  const d = await load();
  const total = Object.values(d.langs).reduce((a, b) => a + b, 0);
  const langs = Object.entries(d.langs).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const shades = ["var(--accent)", "var(--text)", "#b8b4a8", "#6f6c64", "#46443f"];
  return (
    <section id="github" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHead n="07" title="On GitHub" kicker="GitHub" />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal><div className="h-full rounded-3xl border hair bg-surface p-7 sm:p-9">
          <p className="eyebrow">@rishiraj-chaudhary</p>
          <p className="display mt-4 text-7xl">{d.count}</p><p className="text-muted">public repositories</p>
          <p className="eyebrow mb-3 mt-10">Language mix · featured projects</p>
          <div className="flex h-2 overflow-hidden rounded-full bg-line" role="img" aria-label={langs.map(([k, v]) => `${k} ${Math.round((v / total) * 100)}%`).join(", ")}>
            {langs.map(([k, v], i) => <div key={k} style={{ width: `${(v / total) * 100}%`, background: shades[i] }} />)}
          </div>
          <ul className="mt-4 space-y-1.5 text-sm">{langs.map(([k, v], i) => <li key={k} className="flex items-center gap-2"><i className="size-2 rounded-full" style={{ background: shades[i] }} /><span>{k}</span><span className="ml-auto font-mono text-xs text-muted">{Math.round((v / total) * 100)}%</span></li>)}</ul>
          <p className="eyebrow mt-6 !text-[0.62rem]">By bytes of source, VEIL + ZENOVA + TRIX. TRIX's HTML is its generated report.</p>
        </div></Reveal>
        <Reveal delay={0.08}><div className="h-full rounded-3xl border hair p-7 sm:p-9">
          <p className="eyebrow mb-4">{d.live ? "Recently active" : "Featured repositories"}</p>
          <ul className="divide-y divide-line">
            {(d.live ? d.repos.map((r) => ({ name: r.name, desc: r.description, url: r.html_url, meta: `${r.language ?? "—"} · ${new Date(r.pushed_at).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}` }))
              : projects.map((p) => ({ name: p.name, desc: p.oneLiner, url: p.github, meta: p.year }))).map((r) => (
              <li key={r.name}><a href={r.url} target="_blank" rel="noreferrer" className="group grid grid-cols-[1fr_auto] items-center gap-4 py-4">
                <div><p className="font-medium group-hover:text-accent">{r.name}</p>{r.desc && r.desc !== "None" && <p className="line-clamp-1 text-sm text-muted">{r.desc}</p>}</div>
                <span className="flex items-center gap-2 font-mono text-xs text-muted">{r.meta}<ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span></a></li>))}
          </ul>
          <a href={profile.github} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-muted hover:text-accent">All repositories <ArrowUpRight size={14} /></a>
        </div></Reveal>
      </div>
    </section>
  );
}
