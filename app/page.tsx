import type { Metadata } from "next";
import {
  ArrowDown, ArrowUpRight, Cloud, Code2, Database, Github,
  Linkedin, Layers3, Server, Smartphone
} from "lucide-react";

export const metadata: Metadata = {
  title: "Thiyagarajan | Full Stack Developer & React Native Engineer"
};

const github = "https://github.com/mthiyagarajan7373";
const linkedin = "https://www.linkedin.com/in/thiyagarajan-m-11a1962b8";
const resume = "https://drive.google.com/uc?export=download&id=139CAkDMxbwZdJ_lg0ZVxh2DdprbFf0NC";

const projects = [
  {
    title: "Walled AI",
    type: "MCP Authorization Gateway",
    description: "A local authorization layer for the Model Context Protocol. It intercepts MCP filesystem calls and uses a Flask dashboard to allow or block requests.",
    stack: ["Python", "FastMCP", "Flask", "MCP"],
    language: "Python",
    href: "https://github.com/mthiyagarajan7373/Walled_AI"
  },
  {
    title: "React Native Components SDK",
    type: "Reusable Mobile SDK",
    description: "A React Native custom components package with native Android and iOS integration, location services and local database support.",
    stack: ["React Native", "TypeScript", "Android", "iOS"],
    language: "C++",
    href: "https://github.com/mthiyagarajan7373/Reactnative-Components-SDK"
  },
  {
    title: "RN Web & Mobile",
    type: "Cross-platform Application",
    description: "A React Native application for Android, iOS and Web with React Navigation, login, dashboard and AsyncStorage session persistence.",
    stack: ["React Native", "React Native Web", "TypeScript"],
    language: "TypeScript",
    href: "https://github.com/mthiyagarajan7373/RNwebandmobile"
  }
];

const skillGroups = [
  { title: "Frontend", icon: Layers3, items: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", icon: Server, items: ["Node.js", "NestJS", "REST APIs", "Python", "Flask"] },
  { title: "Data", icon: Database, items: ["MongoDB", "PostgreSQL", "MySQL", "AsyncStorage"] },
  { title: "Platform", icon: Cloud, items: ["AWS", "Azure", "Git", "GitHub", "CI/CD"] }
];

async function getRepositories() {
  try {
    const response = await fetch(`${github}/repos?sort=updated&per_page=6`.replace("github.com/", "api.github.com/users/").replace("users/mthiyagarajan7373/repos", "users/mthiyagarajan7373/repos"), { next: { revalidate: 3600 } });
    if (!response.ok) return [];
    return await response.json() as Array<{ id: number; name: string; html_url: string; description: string | null; language: string | null }>;
  } catch {
    return [];
  }
}

export default async function Home() {
  const repos = await getRepositories();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/85 backdrop-blur-xl">
        <nav aria-label="Primary navigation" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="font-mono text-sm font-bold tracking-[0.18em] text-white" aria-label="Go to top">T<span className="text-electric">.</span>M</a>
          <div className="hidden items-center gap-7 md:flex">
            {[["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Projects", "#projects"], ["GitHub", "#github"], ["Contact", "#contact"]].map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-slate-400 transition hover:text-white">{label}</a>
            ))}
            <a href="#contact" className="rounded-full border border-electric/40 bg-electric/10 px-4 py-2 text-sm text-white">Let&apos;s talk</a>
          </div>
          <a href="#contact" className="rounded-lg border border-white/10 px-3 py-2 text-xs text-white md:hidden">Contact</a>
        </nav>
      </header>

      <main id="top" className="overflow-hidden">
        <section className="relative mx-auto flex min-h-[760px] max-w-7xl items-center px-5 pb-20 pt-28 md:px-8 md:pt-32">
          <div className="pointer-events-none absolute right-[-12rem] top-24 h-[32rem] w-[32rem] rounded-full bg-electric/[0.08] blur-[100px]" />
          <div className="relative grid w-full items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-2 font-mono text-xs text-slate-300"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />Available for opportunities</div>
              <p className="mb-4 font-mono text-sm tracking-[0.18em] text-electric">FULL STACK DEVELOPER</p>
              <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl">Thiyagarajan<span className="text-gradient">.</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400 md:text-xl">I build scalable full-stack products and cross-platform mobile experiences using modern web technologies.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-ink transition hover:bg-electric hover:text-white">Explore my work <ArrowDown size={16} /></a>
                <a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-electric/50"><Github size={16} /> GitHub</a>
                <a href={linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-electric/50"><Linkedin size={16} /> LinkedIn</a>
              </div>
              <div className="mt-12 flex flex-wrap gap-10 border-t border-white/[0.07] pt-6">
                <div><p className="text-2xl font-semibold text-white">2.7+</p><p className="mt-1 text-xs text-slate-500">Years experience</p></div>
                <div><p className="text-2xl font-semibold text-white">MERN</p><p className="mt-1 text-xs text-slate-500">Core stack</p></div>
                <div><p className="text-2xl font-semibold text-white">AWS / Azure</p><p className="mt-1 text-xs text-slate-500">Cloud platforms</p></div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[430px]">
              <div className="absolute inset-8 rounded-full bg-electric/10 blur-3xl" />
              <div className="relative rounded-2xl border border-white/[0.08] bg-[#090d20]/90 p-3 shadow-2xl">
                <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3 py-3"><span className="h-2.5 w-2.5 rounded-full bg-red-400/70" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" /><span className="ml-auto font-mono text-[10px] text-slate-600">thiyagarajan.dev</span></div>
                <pre className="overflow-hidden p-5 font-mono text-xs leading-7 text-slate-400 sm:text-sm"><code><span className="text-violet">const</span> developer = {"{"}{"\n"}  name: <span className="text-emerald-300">&apos;Thiyagarajan&apos;</span>,{"\n"}  role: <span className="text-emerald-300">&apos;Full Stack&apos;</span>,{"\n"}  mobile: <span className="text-emerald-300">&apos;React Native&apos;</span>,{"\n"}  stack: [<span className="text-emerald-300">&apos;MERN&apos;</span>, <span className="text-emerald-300">&apos;Next.js&apos;</span>],{"\n"}  focus: <span className="text-emerald-300">&apos;Build with purpose&apos;</span>{"\n"}{"}"};</code></pre>
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-xl border border-white/[0.08] bg-[#0d1329] px-4 py-3 shadow-xl"><p className="font-mono text-xs text-slate-500">Platforms</p><p className="mt-1 text-sm text-white">Web · Android · iOS</p></div>
            </div>
          </div>
        </section>

        <section id="about" className="section-shell"><div className="mx-auto max-w-7xl px-5 md:px-8"><Section title="Engineering digital products with intention." eyebrow="01 / About" /><div className="grid gap-10 md:grid-cols-[1fr_1.25fr]"><p className="text-xl font-medium leading-8 text-white">Full-stack thinking, cross-platform execution.</p><div className="space-y-5 text-base leading-8 text-slate-400"><p>I&apos;m Thiyagarajan, a Full Stack Developer and React Native Engineer with 2.7+ years of experience building modern web and mobile applications.</p><p>My work spans the MERN stack, Next.js, NestJS, React Native and cloud platforms including AWS and Azure. I focus on maintainable architecture, responsive experiences and practical engineering solutions.</p></div></div></div></section>

        <section id="skills" className="section-shell"><div className="mx-auto max-w-7xl px-5 md:px-8"><Section eyebrow="02 / Skills" title="Technical toolkit" description="Technologies and platforms across web, mobile and backend development." /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{skillGroups.map(({ title, icon: Icon, items }) => <article key={title} className="rounded-2xl border border-white/[0.08] bg-panel/60 p-6"><Icon className="mb-8 text-electric" size={22} /><h3 className="mb-4 text-lg font-semibold text-white">{title}</h3><ul className="space-y-3">{items.map((item) => <li key={item} className="flex items-center gap-2 text-sm text-slate-400"><span className="h-1 w-1 rounded-full bg-violet" />{item}</li>)}</ul></article>)}</div></div></section>

        <section id="experience" className="section-shell"><div className="mx-auto max-w-7xl px-5 md:px-8"><Section eyebrow="03 / Experience" title="A practical engineering perspective." /><div className="grid gap-5 lg:grid-cols-[.75fr_1.25fr]"><div className="rounded-2xl border border-electric/20 bg-electric/[0.06] p-7"><p className="font-mono text-xs text-electric">EXPERIENCE</p><p className="mt-4 text-5xl font-semibold text-white">2.7+</p><p className="mt-2 text-slate-400">Years in software development</p></div><article className="rounded-2xl border border-white/[0.08] bg-panel/60 p-7"><p className="font-mono text-xs text-violet">CORE CONTRIBUTION</p><h3 className="mt-4 text-xl font-semibold text-white">Full Stack & React Native Development</h3><p className="mt-4 leading-7 text-slate-400">Experience across frontend interfaces, backend services, databases and cross-platform mobile applications. Verified technologies and public repositories are presented without unconfirmed employment claims.</p></article></div></div></section>

        <section id="projects" className="section-shell"><div className="mx-auto max-w-7xl px-5 md:px-8"><Section eyebrow="04 / Projects" title="Selected work" description="Featured public repositories and the engineering areas they cover." /><div className="grid gap-5 md:grid-cols-2">{projects.map((project, index) => <article key={project.title} className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-panel/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-electric/30 md:p-8 ${index === 0 ? "md:col-span-2" : ""}`}><div className="mb-8 flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-xl border border-electric/20 bg-electric/10 font-mono text-sm font-bold text-electric">{project.title.slice(0, 2).toUpperCase()}</div><a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} className="rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-electric/40 hover:text-white"><ArrowUpRight size={18} /></a></div><p className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-violet">{project.type}</p><h3 className="text-xl font-semibold text-white md:text-2xl">{project.title}</h3><p className="mt-3 min-h-[72px] leading-7 text-slate-400">{project.description}</p><div className="mt-6 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300">{item}</span>)}</div><p className="mt-8 border-t border-white/[0.06] pt-5 text-xs text-slate-500">{project.language}</p></article>)}</div></div></section>

        <section className="section-shell"><div className="mx-auto max-w-7xl px-5 md:px-8"><Section eyebrow="05 / Case studies" title="From repository to engineering intent." /><div className="grid gap-5 lg:grid-cols-3"><article className="rounded-2xl border border-white/[0.08] p-6"><Code2 className="text-electric" /><h3 className="mt-6 text-lg font-semibold text-white">Authorization design</h3><p className="mt-3 text-sm leading-7 text-slate-400">Walled AI uses interception, sandbox path enforcement, request decisions and fail-closed behavior for MCP filesystem operations.</p></article><article className="rounded-2xl border border-white/[0.08] p-6"><Smartphone className="text-electric" /><h3 className="mt-6 text-lg font-semibold text-white">Reusable mobile packages</h3><p className="mt-3 text-sm leading-7 text-slate-400">The Components SDK packages React Native APIs for location permissions, native integration and local database operations.</p></article><article className="rounded-2xl border border-white/[0.08] p-6"><Layers3 className="text-electric" /><h3 className="mt-6 text-lg font-semibold text-white">One codebase, three targets</h3><p className="mt-3 text-sm leading-7 text-slate-400">RN Web & Mobile demonstrates shared React Native code for Android, iOS and Web with navigation and session persistence.</p></article></div></div></section>

        <section className="section-shell"><div className="mx-auto max-w-7xl px-5 md:px-8"><Section eyebrow="06 / Expertise" title="How I approach development" /><div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">{[["01","Frontend systems","Accessible, responsive interfaces built with React and Next.js."],["02","Cross-platform apps","React Native experiences designed to run across mobile and web targets."],["03","Backend architecture","APIs and services structured around clear contracts and maintainable data models."]].map(([n, t, d]) => <div key={n} className="bg-ink p-7"><p className="font-mono text-xs text-electric">{n}</p><h3 className="mt-5 text-lg font-semibold text-white">{t}</h3><p className="mt-3 leading-7 text-slate-400">{d}</p></div>)}</div></div></section>

        <section id="github" className="section-shell"><div className="mx-auto max-w-7xl px-5 md:px-8"><Section eyebrow="07 / GitHub" title="Open repository activity" description="A live snapshot of public repositories, refreshed hourly during rebuilds." /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{repos.length ? repos.map((repo) => <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="group rounded-2xl border border-white/[0.08] bg-panel/60 p-6 transition hover:border-electric/30"><div className="flex items-start justify-between"><Github size={19} className="text-slate-400" /><ArrowUpRight size={16} className="text-slate-600 group-hover:text-electric" /></div><h3 className="mt-6 font-semibold text-white">{repo.name}</h3><p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-400">{repo.description || "No repository description provided."}</p><p className="mt-5 font-mono text-xs text-slate-500">{repo.language || "Mixed / unspecified"}</p></a>) : <p className="rounded-2xl border border-white/[0.08] p-6 text-slate-400">View the <a className="text-electric underline" href={github} target="_blank" rel="noreferrer">GitHub profile</a> for the latest public repositories.</p>}</div></div></section>

        <section className="section-shell"><div className="mx-auto max-w-7xl px-5 md:px-8"><div className="grid items-center gap-8 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-panel to-ink p-7 md:grid-cols-[1fr_auto] md:p-10"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">08 / Resume</p><h2 className="mt-3 text-3xl font-semibold text-white">Résumé download</h2><p className="mt-3 text-slate-400">Download the current résumé directly from Google Drive.</p></div><a href={resume} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-electric hover:text-white">Download resume <ArrowDown size={16} className="ml-2" /></a></div></div></section>

        <section id="contact" className="section-shell"><div className="mx-auto max-w-7xl px-5 md:px-8"><Section eyebrow="09 / Contact" title="Let's build something useful." /><div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]"><div><p className="max-w-md leading-7 text-slate-400">Interested in working together or discussing a project? Connect through GitHub or LinkedIn.</p><div className="mt-8 flex flex-col gap-4"><a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-white"><Github size={17} /> github.com/mthiyagarajan7373</a><a href={linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-white"><Linkedin size={17} /> LinkedIn profile</a></div></div><form className="rounded-2xl border border-white/[0.08] bg-panel/70 p-5 md:p-7"><div className="grid gap-5 sm:grid-cols-2"><label className="text-sm text-slate-300">Name<input required name="name" className="mt-2 w-full rounded-xl border border-white/[0.08] bg-ink px-4 py-3 text-white outline-none focus:border-electric/50" placeholder="Your name" /></label><label className="text-sm text-slate-300">Email<input required type="email" name="email" className="mt-2 w-full rounded-xl border border-white/[0.08] bg-ink px-4 py-3 text-white outline-none focus:border-electric/50" placeholder="you@example.com" /></label></div><label className="mt-5 block text-sm text-slate-300">Message<textarea required name="message" rows={5} className="mt-2 w-full resize-none rounded-xl border border-white/[0.08] bg-ink px-4 py-3 text-white outline-none focus:border-electric/50" placeholder="Tell me about your project" /></label><a href={linkedin} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-electric hover:text-white">Contact on LinkedIn <Linkedin size={16} /></a></form></div></div></section>
      </main>

      <footer className="border-t border-white/[0.06] px-5 py-8"><div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Thiyagarajan. Built with Next.js.</p><a href="#top" className="transition hover:text-white">Back to top ↑</a></div></footer>
    </>
  );
}

function Section({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="mb-10 md:mb-14"><p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-electric">{eyebrow}</p><h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>{description && <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400 md:text-lg">{description}</p>}</div>;
}
