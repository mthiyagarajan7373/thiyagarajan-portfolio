import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Cloud,
  Code2,
  Database,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Smartphone,
} from "lucide-react";

const github = "https://github.com/mthiyagarajan7373";
const linkedin = "https://www.linkedin.com/in/thiyagarajan-m-11a1962b8";
const resume = "https://drive.google.com/file/d/139CAkDMxbwZdJ_lg0ZVxh2DdprbFf0NC/view?usp=sharing";

const projects = [
  {
    number: "01",
    title: "Walled AI",
    type: "MCP authorization gateway",
    description:
      "A local authorization layer for Model Context Protocol filesystem calls, paired with a Flask dashboard to review and allow or block requests.",
    stack: ["Python", "FastMCP", "Flask", "MCP"],
    href: "https://github.com/mthiyagarajan7373/Walled_AI",
    icon: Braces,
    accent: "from-blue-500/20 to-cyan-400/5",
  },
  {
    number: "02",
    title: "React Native Components SDK",
    type: "Reusable mobile SDK",
    description:
      "A custom component package exploring native Android and iOS integration, location services, and local database support.",
    stack: ["React Native", "TypeScript", "Android", "iOS"],
    href: "https://github.com/mthiyagarajan7373/Reactnative-Components-SDK",
    icon: Smartphone,
    accent: "from-violet-500/20 to-fuchsia-400/5",
  },
  {
    number: "03",
    title: "RN Web & Mobile",
    type: "Cross-platform application",
    description:
      "A React Native application targeting Android, iOS, and web, with navigation, sign-in, a dashboard, and AsyncStorage session persistence.",
    stack: ["React Native", "React Native Web", "TypeScript"],
    href: "https://github.com/mthiyagarajan7373/RNwebandmobile",
    icon: Layers3,
    accent: "from-sky-500/20 to-indigo-400/5",
  },
];

const skillGroups = [
  { title: "Frontend & mobile", icon: Layers3, skills: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", icon: Code2, skills: ["Node.js", "NestJS", "REST APIs", "Python", "Flask"] },
  { title: "Data", icon: Database, skills: ["MongoDB", "PostgreSQL", "MySQL", "AsyncStorage"] },
  { title: "Cloud & tools", icon: Cloud, skills: ["AWS", "Azure", "Git", "GitHub", "CI/CD"] },
];

const navigation = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav aria-label="Primary navigation" className="nav-wrap">
          <a className="brand" href="#top" aria-label="Thiyagarajan, home">T<span>.</span>M</a>
          <div className="desktop-nav">
            {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={14} /></a>
          </div>
          <details className="mobile-nav">
            <summary aria-label="Toggle navigation menu"><span>Menu</span><span className="menu-mark">☰</span></summary>
            <div className="mobile-nav-panel">
              {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
              <a href="#contact">Let&apos;s talk <ArrowUpRight size={14} /></a>
            </div>
          </details>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-container">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-copy reveal">
            <div className="availability"><span className="status-dot" /> Full Stack Developer <span className="availability-divider">·</span> React Native Engineer</div>
            <p className="eyebrow hero-eyebrow">Thoughtful engineering. Useful experiences.</p>
            <h1>Hi, I&apos;m<br /><span className="gradient-text">Thiyagarajan.</span></h1>
            <p className="hero-intro">I build full-stack products and cross-platform mobile experiences with a focus on clean interfaces, dependable systems, and meaningful details.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16} /></a>
              <a className="button button-secondary" href={github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
              <a className="button button-secondary" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a>
            </div>
            <div className="hero-stats">
              <div><strong>2.7+</strong><span>Years of experience</span></div>
              <div><strong>MERN</strong><span>Core stack</span></div>
              <div><strong>Web + mobile</strong><span>Product focus</span></div>
            </div>
          </div>
          <div className="hero-art reveal delay-1" aria-label="A short code introduction">
            <div className="code-window">
              <div className="window-bar"><span /><span /><span /><label>developer.ts</label></div>
              <pre><code><span className="code-purple">const</span> developer = {'{'}{ "\n" }
  name: <span className="code-green">&quot;Thiyagarajan&quot;</span>,{ "\n" }
  role: <span className="code-green">&quot;Full Stack Developer&quot;</span>,{ "\n" }
  focus: [<span className="code-green">&quot;Web&quot;</span>, <span className="code-green">&quot;Mobile&quot;</span>],{ "\n" }
  mindset: <span className="code-green">&quot;Build with care&quot;</span>{ "\n" }
{'}'};</code></pre>
              <div className="code-footer"><span className="status-dot" /> available for meaningful work</div>
            </div>
            <div className="floating-note"><span className="note-icon"><Code2 size={17} /></span><span><b>Built for people</b><small>Designed to work everywhere</small></span></div>
          </div>
          <a className="scroll-hint" href="#about"><span>Scroll to explore</span><ArrowDownRight size={15} /></a>
        </section>

        <section id="about" className="section-block section-container">
          <SectionHeading index="01" eyebrow="A little about me" title="Engineering with curiosity and care." />
          <div className="about-grid">
            <p className="about-lead">I&apos;m a developer who enjoys turning ideas into <span className="text-bright">polished, practical software</span>—from responsive web interfaces to applications that feel at home on mobile.</p>
            <div className="about-detail"><p>My work spans frontend and backend development, cross-platform mobile, and cloud platforms. I care about how products feel to use as much as how they work under the hood.</p><p>I like learning by building, collaborating across the stack, and making thoughtful improvements at every stage—from the first component to the final interaction.</p></div>
          </div>
          <div className="principles"><span>Curious by default</span><span>Full-stack perspective</span><span>Details matter</span></div>
        </section>

        <section id="skills" className="section-block section-container">
          <SectionHeading index="02" eyebrow="Technical skills" title="The tools behind the work." description="A practical toolkit across web, mobile, backend, and cloud." />
          <div className="skill-grid">
            {skillGroups.map(({ title, icon: Icon, skills }) => <article className="skill-card" key={title}><div className="skill-title"><span className="icon-tile"><Icon size={18} /></span><h3>{title}</h3></div><div className="skill-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}
          </div>
        </section>

        <section id="experience" className="section-block section-container">
          <SectionHeading index="03" eyebrow="Professional experience" title="A hands-on engineering perspective." description="2.7+ years building across the product stack—with a focus on useful, maintainable software." />
          <article className="experience-card">
            <div className="experience-marker"><span className="status-dot" /></div>
            <div className="experience-main"><p className="experience-duration">2.7+ YEARS <span>·</span> FULL-STACK & CROSS-PLATFORM</p><h3>Building from interface to infrastructure</h3><p>Experience working across modern web applications and mobile products: shaping responsive interfaces, connecting APIs and data, and delivering features across platforms.</p><div className="skill-tags">{["React", "TypeScript", "React Native", "Node.js", "Cloud platforms"].map((skill) => <span key={skill}>{skill}</span>)}</div></div>
            <span className="experience-index">01</span>
          </article>
        </section>

        <section id="projects" className="section-block section-container">
          <SectionHeading index="04" eyebrow="Selected projects" title="A few things I&apos;ve been building." description="Explore the source, implementation details, and ideas behind these projects on GitHub." />
          <div className="project-grid">
            {projects.map(({ number, title, type, description, stack, href, icon: Icon, accent }) => <article className="project-card" key={title}>
              <div className={`project-visual bg-gradient-to-br ${accent}`}><span className="project-number">PROJECT / {number}</span><Icon className="project-icon" size={48} strokeWidth={1.2} /><span className="visual-orbit orbit-one" /><span className="visual-orbit orbit-two" /></div>
              <div className="project-content"><p className="project-type">{type}</p><h3>{title}</h3><p className="project-description">{description}</p><div className="skill-tags">{stack.map((item) => <span key={item}>{item}</span>)}</div><a className="project-link" href={href} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16} /></a></div>
            </article>)}
          </div>
        </section>

        <section id="case-studies" className="section-block section-container">
          <SectionHeading index="05" eyebrow="Project case studies" title="The thinking behind the builds." description="A closer look at the problem each project explores and the engineering approach behind it." />
          <div className="case-grid">
            <article className="case-card"><span className="case-label">01 / SECURITY & AI</span><h3>Making tool access explicit</h3><p>Walled AI explores how an authorization step can sit between an MCP client and filesystem tools. Requests can be reviewed in a local dashboard before being allowed or blocked.</p><a href={projects[0].href} target="_blank" rel="noreferrer">Explore Walled AI <ArrowUpRight size={15} /></a></article>
            <article className="case-card"><span className="case-label">02 / CROSS-PLATFORM</span><h3>One experience, multiple platforms</h3><p>RN Web &amp; Mobile brings navigation, sign-in, dashboard, and session persistence together in a React Native application built for Android, iOS, and web.</p><a href={projects[2].href} target="_blank" rel="noreferrer">Explore the app <ArrowUpRight size={15} /></a></article>
          </div>
        </section>

        <section id="github" className="section-block section-container">
          <div className="github-panel"><div className="github-symbol"><Github size={27} /></div><div className="github-copy"><p className="eyebrow">Open source &amp; experiments</p><h2>More of my work lives on GitHub.</h2><p>Browse my public repositories for source code, project details, and what I&apos;m exploring next.</p></div><a className="button button-secondary" href={github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={15} /></a></div>
        </section>

        <section className="resume-section section-container"><div className="resume-panel"><div><p className="eyebrow">Want the quick overview?</p><h2>Get to know my experience.</h2><p>View or download my resume from Google Drive.</p></div><a className="button button-primary" href={resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16} /></a></div></section>

        <section id="contact" className="section-block section-container contact-section">
          <SectionHeading index="06" eyebrow="Get in touch" title="Let&apos;s build something useful." description="Have a project in mind or want to connect? Reach me through the profiles below." />
          <div className="contact-links"><a href={linkedin} target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={19} /></span><span><small>Connect professionally</small><strong>LinkedIn</strong></span><ArrowUpRight className="contact-arrow" size={17} /></a><a href={github} target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={19} /></span><span><small>See what I&apos;m building</small><strong>GitHub</strong></span><ArrowUpRight className="contact-arrow" size={17} /></a></div>
          <p className="contact-note"><Mail size={15} /> No email address was provided; please use LinkedIn to get in touch.</p>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-inner"><a className="brand" href="#top">T<span>.</span>M</a><p>Designed and built with care by Thiyagarajan.</p><a href="#top" className="back-top">Back to top ↑</a></div></footer>
    </>
  );
}

function SectionHeading({ index, eyebrow, title, description }: { index: string; eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><p className="eyebrow"><span>{index}</span> / {eyebrow}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>;
}
