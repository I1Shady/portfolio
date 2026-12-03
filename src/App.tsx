import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Braces, Bug,
  Code2, Mail, Menu, Moon, Shield, Sun, Terminal, X,
} from "lucide-react";

const projects = [
  {
    number: "01", name: "TradeLog", type: "PRODUCT / FULL-STACK",
    description: "A smart trading journal focused on making trade reviews easier. Voice-first journaling turns quick thoughts into structured records, reducing repetitive manual entry.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    status: "IN DEVELOPMENT", href: "https://github.com/I1Shady/Tradelog",
    detail: "Designed around a practical trading workflow: capture a thought, structure the entry with language models, and review trades with a clear journal interface.",
  },
  {
    number: "02", name: "PriceAlert", type: "AUTOMATION / RUST",
    description: "A lightweight market-monitoring tool that tracks price levels and sends Telegram alerts when selected conditions are met.",
    stack: ["Rust", "Telegram Bot API", "Market Data"],
    status: "PERSONAL PROJECT", href: "https://github.com/I1Shady",
    detail: "Built to make important price areas easier to monitor without keeping charts open all day.",
  },
  {
    number: "03", name: "Recon Toolkit", type: "SECURITY / AUTOMATION",
    description: "A collection of small reconnaissance utilities and scripts built to streamline repeatable parts of web security testing.",
    stack: ["Go", "Python", "Linux"],
    status: "ONGOING", href: "https://github.com/I1Shady",
    detail: "Focused on practical automation, readable output, and fitting into an existing testing workflow.",
  },
];

const skills = [
  { title: "Web Security", text: "Web application testing, vulnerability analysis, and hands-on practice.", icon: Shield },
  { title: "Bug Bounty", text: "Exploring real-world attack surfaces and documenting security findings.", icon: Bug },
  { title: "Automation", text: "Building small tools that remove repetitive work from technical workflows.", icon: Terminal },
  { title: "Software", text: "Developing practical applications with a focus on clarity and usability.", icon: Code2 },
];

function Header({ theme, onToggleTheme }: { theme: "light" | "dark"; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  return <header className="site-header">
    <div className="nav-wrap">
      <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">YA<span>.</span></span><span className="brand-caption">INDEPENDENT DEVELOPER<br />& SECURITY ENTHUSIAST</span></Link>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={20}/> : <Menu size={20}/>}</button>
      <nav className={open ? "nav-links nav-open" : "nav-links"}>
        <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/projects" onClick={() => setOpen(false)}>Projects</NavLink>
        <button className="theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`} title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>{theme === "light" ? <Moon size={15}/> : <Sun size={15}/>}<span>{theme === "light" ? "DARK" : "LIGHT"}</span></button>
        <a href="mailto:azadiyounes8@gmail.com" className="nav-contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={14}/></a>
      </nav>
    </div>
    <div className="nav-progress"><span style={{ transform: location.pathname === "/projects" ? "scaleX(1)" : "scaleX(.38)" }}/></div>
  </header>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span className="eyebrow-dot"/>{children}</div>;
}

function Footer() {
  return <footer className="footer">
    <div className="footer-top"><span className="mono">HAVE A PROJECT IN MIND?</span><a href="mailto:azadiyounes8@gmail.com">Let’s make it useful. <ArrowUpRight size={18}/></a></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Younes Azadi</span><span>BUILT WITH CURIOSITY <span className="accent">✳</span></span><div className="footer-social"><a href="https://github.com/I1Shady" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:azadiyounes8@gmail.com">Email</a></div></div>
  </footer>;
}

function Home() {
  return <main>
    <section className="hero section-pad">
      <div className="hero-grid">
        <div className="hero-copy">
          <Eyebrow>WEB SECURITY <span className="eyebrow-slash">/</span> SOFTWARE DEVELOPMENT</Eyebrow>
          <h1>Curious by nature.<br/><span className="muted-heading">Built to</span> <span className="highlight-word">investigate.</span></h1>
          <p className="hero-lead">I’m Younes — I explore how web applications work, where they break, and how thoughtful software can make complex workflows simpler.</p>
          <div className="hero-actions"><Link to="/projects" className="button button-dark">Explore projects <ArrowUpRight size={16}/></Link><a href="mailto:azadiyounes8@gmail.com" className="text-link">Get in touch <ArrowDownRight size={15}/></a></div>
        </div>
        <div className="hero-visual" aria-label="Abstract technical grid illustration">
          <div className="visual-top mono"><span>FIG. 001</span><span>FIELD NOTES / 2026</span></div>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="visual-cross cross-a"/><div className="visual-cross cross-b"/>
          <div className="visual-core"><Shield size={42} strokeWidth={1}/><span>OBSERVE<br/>ANALYZE<br/>BUILD</span></div>
          <div className="visual-coord mono">31° 32' N<br/>54° 21' E</div>
          <div className="visual-index mono">YA / 001</div>
          <div className="visual-bottom mono"><span>SECURITY MINDED</span><span>ENGINEERING FOCUSED</span></div>
        </div>
      </div>
      <div className="hero-meta mono"><span>BASED IN IRAN · OPEN TO REMOTE COLLABORATION</span><span>SCROLL TO EXPLORE <ArrowDownRight size={13}/></span></div>
    </section>

    <section className="dark-section section-pad">
      <div className="section-heading"><Eyebrow>WHAT I WORK ON</Eyebrow><span className="section-index mono">01 — AREAS OF FOCUS</span></div>
      <div className="focus-grid">{skills.map((item, i) => <motion.article className="focus-card" key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><div className="focus-card-top"><item.icon size={21} strokeWidth={1.4}/><span className="mono">0{i + 1}</span></div><h3>{item.title}</h3><p>{item.text}</p><div className="focus-line"/></motion.article>)}</div>
      <div className="dark-note"><span className="note-mark">↳</span><p>I value understanding the underlying system — not just making a tool work, but knowing why it works.</p></div>
    </section>

    <section className="about-section section-pad">
      <div className="about-side"><Eyebrow>A LITTLE ABOUT ME</Eyebrow><span className="section-index mono">02 — APPROACH</span></div>
      <div className="about-main"><h2>Learning by taking things apart, then building them <span className="serif-italic">better.</span></h2><p>I spend my time between web security and software development. On the security side, I practice identifying weaknesses in web applications and understanding their impact. On the development side, I build tools and products shaped by problems I run into myself.</p><p>I’m continuously learning, experimenting, and refining my approach. I prefer honest engineering over impressive-sounding labels.</p><div className="tool-list"><span className="mono">TOOLS I OFTEN REACH FOR</span><div>{["Linux", "Burp Suite", "Python", "Go", "Rust", "TypeScript", "Git"].map(t => <span key={t}>{t}</span>)}</div></div></div>
    </section>

    <section className="selected-section section-pad">
      <div className="section-heading"><div><Eyebrow>SELECTED WORK</Eyebrow><h2>Things I’ve <span className="serif-italic">put together.</span></h2></div><Link to="/projects" className="text-link">All projects <ArrowUpRight size={15}/></Link></div>
      <div className="selected-list">{projects.slice(0, 2).map(p => <Link to="/projects" className="selected-row" key={p.number}><span className="mono project-num">{p.number}</span><div><h3>{p.name}</h3><span className="mono project-type">{p.type}</span></div><p>{p.description}</p><ArrowUpRight className="selected-arrow" size={20}/></Link>)}</div>
    </section>

    <section className="contact-band section-pad"><div><Eyebrow>OPEN FOR CONVERSATION</Eyebrow><h2>Good work starts<br/>with a <span className="serif-italic">good question.</span></h2></div><a href="mailto:azadiyounes8@gmail.com" className="contact-circle"><Mail size={23}/><span>GET IN<br/>TOUCH</span><ArrowUpRight size={17}/></a></section>
  </main>;
}

function Projects() {
  return <main className="projects-page">
    <section className="projects-hero section-pad"><Eyebrow>SELECTED WORK / EXPERIMENTS</Eyebrow><h1>Built to solve.<br/><span className="serif-italic">Made to explore.</span></h1><p>A collection of tools, experiments, and products shaped by curiosity and practical problems.</p><div className="projects-count mono">03 PROJECTS <span>— UPDATED DEC 2026</span></div></section>
    <section className="project-catalog section-pad">{projects.map((p, i) => <motion.article className="project-card" key={p.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
      <div className="project-card-head"><span className="mono">{p.number} / {p.type}</span><span className="status"><i/> {p.status}</span></div>
      <div className="project-card-body"><div className="project-visual"><div className="project-visual-grid"/><span className="project-visual-number mono">{p.number}</span><div className="project-symbol">{i === 0 ? <Braces size={52}/> : i === 1 ? <Terminal size={52}/> : <Bug size={52}/>}</div><span className="mono project-visual-caption">Y.A / WORK LOG</span></div>
      <div className="project-info"><h2>{p.name}</h2><p>{p.description}</p><p className="project-detail">{p.detail}</p><div className="tag-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div><a href={p.href} target="_blank" rel="noreferrer" className="project-link">View project <ArrowUpRight size={16}/></a></div></div>
    </motion.article>)}</section>
    <section className="project-cta section-pad"><span className="mono">HAVE AN INTERESTING PROBLEM?</span><a href="mailto:azadiyounes8@gmail.com">Let’s talk about it <ArrowUpRight size={18}/></a></section>
  </main>;
}

export default function App() {
  const location = useLocation();
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    return saved === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(current => current === "light" ? "dark" : "light");

  return <div className="app-shell" data-theme={theme}><Header theme={theme} onToggleTheme={toggleTheme}/><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .22 }}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/projects" element={<Projects/>}/><Route path="*" element={<Home/>}/></Routes><Footer/></motion.div></AnimatePresence></div>;
}