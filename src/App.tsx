import { useState } from "react";
import "./world.css";

type Panel = "home" | "about" | "projects" | "skills" | "contact";

const pages: Record<Exclude<Panel, "home">, { eyebrow: string; title: string; copy: string; details: string[] }> = {
  about: {
    eyebrow: "THE PERSON BEHIND THE CHARACTER",
    title: "About Younes",
    copy: "Developer, trader and curious builder. I learn by building real things, exploring how systems work and turning ideas into practical projects.",
    details: ["Web development", "Security research", "Linux & open source"]
  },
  projects: {
    eyebrow: "SELECTED WORK",
    title: "Things I've built",
    copy: "A few projects from the workshop — products, experiments and tools shaped by curiosity.",
    details: ["TradeLog — Smart Trading Journal", "Interactive portfolio", "Security & automation tools"]
  },
  skills: {
    eyebrow: "TOOLS OF THE TRADE",
    title: "Skills & stack",
    copy: "The tools I use to build, investigate and keep learning.",
    details: ["TypeScript · JavaScript · React", "Python · Go · Rust", "Linux · Web security · Git"]
  },
  contact: {
    eyebrow: "OPEN CHANNEL",
    title: "Let's connect",
    copy: "Have an interesting idea, a project or a challenge? I'd be glad to hear about it.",
    details: ["GitHub: github.com/I1Shady", "LinkedIn: Younes Azadi", "Email: hello@younesazadi.dev"]
  }
};

export default function App() {
  const [panel, setPanel] = useState<Panel>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const open = (next: Panel) => {
    setPanel(next);
    setMenuOpen(false);
  };

  return (
    <main className="portfolio-scene">
      <div className="scene-shade" />
      <header className="scene-header">
        <button className="scene-logo" onClick={() => open("home")} aria-label="Go home">Y.A</button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
        <nav className={menuOpen ? "scene-nav is-open" : "scene-nav"} aria-label="Main navigation">
          {(["home", "about", "projects", "skills", "contact"] as Panel[]).map((item) => (
            <button key={item} className={panel === item ? "active" : ""} onClick={() => open(item)}>{item}</button>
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
        <button className="hotspot jesse" onClick={() => open("about")} aria-label="Jesse — About">
          <span>Jesse <small>About me</small></span>
        </button>
        <button className="hotspot rv" onClick={() => open("projects")} aria-label="The RV — Projects">
          <span>The RV <small>My projects</small></span>
        </button>
        <button className="hotspot saul" onClick={() => open("contact")} aria-label="Better Call Saul — Contact">
          <span>Better Call Saul <small>Contact</small></span>
        </button>
        <button className="hotspot station" onClick={() => open("skills")} aria-label="Explore skills">
          <span>Explore <small>My skills</small></span>
        </button>
      </div>

      <div className="scene-hints"><span><b>W A S D</b> Move</span><span>◉　Look Around</span></div>
      <div className="scene-scroll-hint"><span>Scroll to explore</span><i /></div>

      {panel !== "home" && (
        <div className="page-overlay" role="dialog" aria-modal="true" aria-label={pages[panel].title}>
          <button className="panel-close" onClick={() => open("home")} aria-label="Close page">×</button>
          <div className="page-card">
            <span className="page-eyebrow">{pages[panel].eyebrow}</span>
            <h2>{pages[panel].title}</h2>
            <p>{pages[panel].copy}</p>
            <ul>{pages[panel].details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            {panel === "contact" && <a className="contact-link" href="https://github.com/I1Shady" target="_blank" rel="noreferrer">Open GitHub ↗</a>}
            <button className="back-home" onClick={() => open("home")}>← Back to the scene</button>
          </div>
        </div>
      )}
    </main>
  );
}
