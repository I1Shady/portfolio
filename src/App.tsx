import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Code2, Terminal, Shield, BarChart3 } from "lucide-react";
import "./world.css";

type Panel = "about" | "contact" | null;
type Section = "home" | "about" | "projects" | "skills" | "contact";

const projects = [
  {
    number: "01",
    name: "TradeLog",
    category: "PRODUCT · TRADING",
    description: "A smart trading journal focused on making trade capture faster with voice-first workflows, structured reviews and useful performance insights.",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    href: "https://github.com/I1Shady/Tradelog"
  },
  {
    number: "02",
    name: "TheLab",
    category: "ENGINEERING · KNOWLEDGE",
    description: "A developer's engineering journal for documenting projects, technical decisions, debugging investigations, code reviews, optimizations and lessons learned.",
    tags: ["React", "TypeScript", "Vite", "React Router", "Tailwind CSS"],
    href: "https://github.com/I1Shady/theLab"
  },
  {
    number: "03",
    name: "Personal Portfolio",
    category: "CREATIVE DEVELOPMENT",
    description: "An interactive portfolio built around a cinematic visual identity, custom artwork and a mix of immersive and editorial page layouts.",
    tags: ["React", "TypeScript", "CSS", "Vite"],
    href: "https://github.com/I1Shady/portfolio"
  },
  {
    number: "04",
    name: "Security & Automation",
    category: "SECURITY · TOOLING",
    description: "A collection of experiments and tools for web security testing, reconnaissance and automating repetitive technical workflows.",
    tags: ["Python", "Go", "Linux", "Web Security"],
    href: "https://github.com/I1Shady"
  }
];

const skillGroups = [
  { icon: Code2, title: "Development", description: "Building interfaces, applications and practical tools.", skills: ["JavaScript", "TypeScript", "React", "Node.js", "Python"] },
  { icon: Terminal, title: "Systems & Tooling", description: "Working close to the system and automating workflows.", skills: ["Linux", "Bash", "Git", "Go", "Rust"] },
  { icon: Shield, title: "Web Security", description: "Exploring application security and testing web systems.", skills: ["Web Pentesting", "Burp Suite", "Reconnaissance", "OWASP"] },
  { icon: BarChart3, title: "Trading", description: "Market structure, journaling and systematic review.", skills: ["Technical Analysis", "Price Action", "Trade Journaling"] }
];

function SiteHeader({ active, onNavigate }: { active: Section; onNavigate: (section: Section) => void }) {
  return (
    <header className="scene-header">
      <button className="scene-logo" onClick={() => onNavigate("home")} aria-label="Go home">Y.A</button>
      <nav className="scene-nav" aria-label="Main navigation">
        {(["home", "about", "projects", "skills", "contact"] as Section[]).map((item) => (
          <button key={item} className={active === item ? "active" : ""} onClick={() => onNavigate(item)}>{item}</button>
        ))}
      </nav>
    </header>
  );
}

function InnerPage({ type, onNavigate }: { type: "projects" | "skills"; onNavigate: (section: Section) => void }) {
  const isProjects = type === "projects";
  return (
    <main className={`content-page ${type}-page`}>
      <div className="content-page-glow" />
      <SiteHeader active={type} onNavigate={onNavigate} />
      <section className="content-page-inner">
        <div className="content-page-topline">
          <span className="page-index">Y.A / 0{isProjects ? "2" : "3"}</span>
          <span className="page-kicker">{isProjects ? "SELECTED WORK & EXPERIMENTS" : "WHAT I WORK WITH"}</span>
        </div>
        <div className="content-page-heading">
          <div>
            <p className="page-eyebrow">{isProjects ? "A FEW THINGS I'VE PUT INTO THE WORLD" : "TOOLS, CURIOSITY & CONTINUOUS LEARNING"}</p>
            <h1>{isProjects ? <>Selected <em>Projects.</em></> : <>Skills & <em>Toolkit.</em></>}</h1>
          </div>
          <p className="page-intro">{isProjects
            ? "Products, experiments and tools built through curiosity — from trading workflows to security and creative development."
            : "A practical toolkit shaped by building, breaking, investigating and learning. Not a checklist — a work in progress."}</p>
        </div>

        {isProjects ? (
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <span className="project-category">{project.category}</span>
                  <h2>{project.name}</h2>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                </div>
                <a className="project-open" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}><ArrowUpRight /></a>
              </article>
            ))}
          </div>
        ) : (
          <div className="skill-grid">
            {skillGroups.map(({ icon: Icon, title, description, skills }, index) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-top"><span>0{index + 1}</span><Icon size={22} strokeWidth={1.5} /></div>
                <h2>{title}</h2>
                <p>{description}</p>
                <div className="skill-tags">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        )}
        <footer className="content-page-footer">
          <span>{isProjects ? "MORE EXPERIMENTS ARE ALWAYS IN PROGRESS." : "ALWAYS LEARNING. ALWAYS BUILDING."}</span>
          <button onClick={() => onNavigate("home")}><ArrowLeft size={16} /> Back to the scene</button>
        </footer>
      </section>
    </main>
  );
}

export default function App() {
  const [panel, setPanel] = useState<Panel>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const route = location.pathname.replace(/\/$/, "") || "/";
  const currentPage = route === "/projects" ? "projects" : route === "/skills" ? "skills" : "home";

  const open = (next: Section) => {
    setMenuOpen(false);
    if (next === "projects" || next === "skills") {
      setPanel(null);
      navigate(next === "projects" ? "/projects" : "/skills");
    } else if (next === "home") {
      setPanel(null);
      navigate("/");
    } else {
      if (route !== "/") navigate("/");
      setPanel(next);
    }
  };

  if (currentPage !== "home") return <InnerPage type={currentPage} onNavigate={open} />;

  return (
    <main className="portfolio-scene">
      <div className="scene-shade" />
      <header className="scene-header">
        <button className="scene-logo" onClick={() => open("home")} aria-label="Go home">Y.A</button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
        <nav className={menuOpen ? "scene-nav is-open" : "scene-nav"} aria-label="Main navigation">
          {(["home", "about", "projects", "skills", "contact"] as Section[]).map((item) => (
            <button key={item} className={(item === "home" && !panel) || panel === item ? "active" : ""} onClick={() => open(item)}>{item}</button>
          ))}
        </nav>
      </header>

      <section className="hero-copy" aria-label="Introduction">
        <span className="hero-hello">Hey, I'm</span>
        <h1>Younes <em>Azadi</em></h1>
        <p className="hero-roles">Developer <i>/</i> Trader <i>/</i> Dreamer</p>
        <p className="hero-tagline">Building cool shit,<br />breaking boundaries,<br />and exploring the unknown.</p>
        <button className="hero-explore" onClick={() => open("projects")}>Explore My World <span>→</span></button>
      </section>

      <div className="scene-hotspots" aria-label="Explore the scene">
        <button className="hotspot jesse" onClick={() => open("about")} aria-label="Jesse — About"><span>Jesse <small>About me</small></span></button>
        <button className="hotspot rv" onClick={() => open("projects")} aria-label="The RV — Projects"><span>The RV <small>My projects</small></span></button>
        <button className="hotspot saul" onClick={() => open("contact")} aria-label="Better Call Saul — Contact"><span>Better Call Saul <small>Contact</small></span></button>
        <button className="hotspot station" onClick={() => open("skills")} aria-label="Explore skills"><span>Explore <small>My skills</small></span></button>
      </div>

      <div className="scene-explore-hint"><span className="explore-line" /><span>EXPLORE THE SCENE</span><b>·</b><span>CLICK ANY OBJECT</span><span className="explore-line" /></div>

      {panel && (
        <div className="page-overlay" role="dialog" aria-modal="true" aria-label={panel === "about" ? "About Younes" : "Contact Younes"}>
          <button className="panel-close" onClick={() => setPanel(null)} aria-label="Close page">×</button>
          <div className="page-card">
            {panel === "about" ? <>
              <span className="page-eyebrow">THE PERSON BEHIND THE CHARACTER</span>
              <h2>About Younes</h2>
              <p>Developer, trader and curious builder. I learn by building real things, exploring how systems work and turning ideas into practical projects.</p>
              <ul><li>Web development</li><li>Security research</li><li>Linux & open source</li></ul>
              <button className="back-home" onClick={() => setPanel(null)}>← Back to the scene</button>
            </> : <>
              <span className="page-eyebrow">OPEN CHANNEL</span>
              <h2>Let's connect</h2>
              <p>Have an interesting idea, a project or a challenge? I'd be glad to hear about it.</p>
              <ul><li>GitHub: github.com/I1Shady</li><li>LinkedIn: Younes Azadi</li></ul>
              <a className="contact-link" href="https://github.com/I1Shady" target="_blank" rel="noreferrer">Open GitHub ↗</a>
              <button className="back-home" onClick={() => setPanel(null)}>← Back to the scene</button>
            </>}
          </div>
        </div>
      )}
    </main>
  );
}
