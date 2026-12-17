"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUp, ArrowUpRight, Gauge, GraduationCap, MapPin } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import portrait from "@/public/mahmoud-portrait.webp";
import ArchitectureDiagram from "./ArchitectureDiagram";
import PortfolioNav from "./PortfolioNav";
import { type Mode, useCountUp } from "./hooks";
import {
  communityStats, currentJob, experience, links, psTracker, skills, stackStrip,
  taskFlow, tickerWords, universitySystem, type Highlight,
} from "./portfolio-content";

const MODE_KEY = "portfolio-style";

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack" aria-label="Technologies" role="list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function Hero({ animated }: { animated: boolean }) {
  return (
    <section className="hero-band" id="top" aria-labelledby="name">
      {animated && (
        <div className="aurora" aria-hidden="true">
          <span className="aurora-a" />
          <span className="aurora-b" />
        </div>
      )}
      <div className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow hero-role rv"><span className="dot" aria-hidden="true" />Software Engineer · Cairo, Egypt</p>
          <h1 id="name" className="hero-name">
            <span className="mask"><span className="word">Mahmoud</span></span>
            <span className="mask"><span className="word word-2">Alaa<span className="accent">.</span></span></span>
          </h1>
          <p className="hero-tagline rv">
            {animated ? (
              <>
                Building{" "}
                <span className="ticker" aria-hidden="true">
                  <span>{[...tickerWords, tickerWords[0]].map((w, i) => <span key={i}>{w}</span>)}</span>
                </span>
                <span className="sr-only">{tickerWords.join(", ")}</span>
              </>
            ) : (
              "Event-driven backends · Real-time features · Load-tested APIs"
            )}
          </p>
          <p className="hero-intro rv">
            I build backend systems and coach competitive programmers. At Siyaq, I work on Laravel
            APIs. I built PS Tracker to help ICPC coaches track trainee progress.
          </p>
          <div className="hero-actions rv">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a className="button button-quiet" href="#contact">Get in touch</a>
          </div>
          <dl className="hero-facts rv">
            <div><dt>Now</dt><dd>{currentJob.company} · {currentJob.role}</dd></div>
            <div><dt>Education</dt><dd>Helwan University · B.Sc. CS, 2027</dd></div>
            <div><dt>Community</dt><dd>ICPC Helwan · President</dd></div>
          </dl>
        </div>
        <div className="hero-profile rv">
          <div className="float">
            <span className="portrait-frame" aria-hidden="true" />
            <figure className="portrait-card">
              <Image src={portrait} alt="Mahmoud Alaa wearing his ACPC shirt" fill preload unoptimized className="portrait-image" />
              <figcaption className="sr-only"><MapPin size={15} aria-hidden="true" /> Cairo, Egypt</figcaption>
              <a className="current-role" href="#experience">
                <span className="dot" aria-hidden="true" />
                <span>
                  <span className="eyebrow">Currently at {currentJob.company}</span>
                  <strong>{currentJob.role}</strong>
                </span>
              </a>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function StackStrip({ animated }: { animated: boolean }) {
  const item = (t: string, i: number) => <li key={`${t}-${i}`}><span className="accent">/</span> {t}</li>;
  return (
    <section className={`stack-strip${animated ? " is-marquee" : ""}`} aria-label="Technologies I use">
      {animated ? (
        <div className="marquee">
          <ul>{stackStrip.map(item)}</ul>
          <ul aria-hidden="true">{stackStrip.map(item)}</ul>
        </div>
      ) : (
        <ul className="shell">{stackStrip.map(item)}</ul>
      )}
    </section>
  );
}

function SectionHeading({ index, title, id, children }: { index: string; title: string; id: string; children?: React.ReactNode }) {
  return (
    <div className="section-heading">
      <span className="section-index">{index}</span>
      <h2 id={id}>{title}<span className="accent">.</span></h2>
      <span className="rule" aria-hidden="true" />
      {children}
    </div>
  );
}

function Benchmarks({ animated }: { animated: boolean }) {
  const ref = useRef<HTMLDListElement>(null);
  const p = useCountUp(ref, animated);
  return (
    <dl ref={ref} className="benchmark-metrics">
      {psTracker.benchmark.map(({ value, decimals, suffix, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{(value * p).toFixed(decimals)}{suffix}</dd>
        </div>
      ))}
    </dl>
  );
}

function Highlights({ items }: { items: Highlight[] }) {
  const row = ({ title, description }: Highlight) => (
    <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
  );
  return (
    <div className="project-highlights">
      <h4 className="eyebrow">Engineering details</h4>
      <dl>{items.slice(0, 3).map(row)}</dl>
      <details>
        <summary>All engineering details ({items.length - 3} more)</summary>
        <dl>{items.slice(3).map(row)}</dl>
      </details>
    </div>
  );
}

function Work({ animated }: { animated: boolean }) {
  return (
    <section id="work" className="section shell" aria-labelledby="work-title">
      <SectionHeading index="01" title="Selected work" id="work-title">
        <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
          GitHub profile <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </SectionHeading>
      <p className="section-lede">
        Each project has a walkthrough of how it works. Press <b>Play</b> or pick a step to follow the data through the system.
      </p>

      <article className="project vw">
        <div className="project-top">
          <div className="project-copy">
            <p className="eyebrow project-kind">{psTracker.kind}</p>
            <h3 className="project-title project-title--lg">{psTracker.title}</h3>
            <p className="project-description">{psTracker.description}</p>
            <Stack items={psTracker.stack} />
            <div className="project-links">
              <a className="button button-primary" href={psTracker.url} target="_blank" rel="noreferrer">
                Live site <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="text-link" href={psTracker.repository} target="_blank" rel="noreferrer" aria-label="PS Tracker on GitHub">
                Source code <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="benchmark">
            <p className="eyebrow benchmark-title"><Gauge size={18} aria-hidden="true" /> k6 load test</p>
            <Benchmarks animated={animated} />
          </div>
        </div>
        <ArchitectureDiagram diagram={psTracker.diagram} animated={animated} />
      </article>

      {[taskFlow, universitySystem].map((project) => (
        <article className="project vw" key={project.title}>
          <div className="project-top project-top--padded">
            <div className="project-copy project-copy--flush">
              <p className="eyebrow project-kind">{project.kind}</p>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <Stack items={project.stack} />
              <a className="text-link" href={project.repository} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
                Source code <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <Highlights items={project.highlights} />
          </div>
          <ArchitectureDiagram diagram={project.diagram} animated={animated} />
        </article>
      ))}
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section shell" aria-labelledby="experience-title">
      <SectionHeading index="02" title="Experience" id="experience-title" />
      <ol className="job-list" role="list">
        {experience.map((job) => (
          <li className="job vw" key={job.company}>
            <p className="job-period">{job.period}</p>
            <div className="job-main">
              <span className="job-fill" aria-hidden="true" />
              <span className="job-dot" aria-hidden="true" />
              <div className="job-company">
                <p>{job.company}</p>
                {job.current && <span className="current-tag"><span className="dot" aria-hidden="true" />Current</span>}
              </div>
              <h3>{job.role}</h3>
              <ul className="job-details">
                {job.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about-band" aria-labelledby="about-title">
      <div className="shell about-grid">
        <div className="about-copy vw">
          <div className="section-heading section-heading--short">
            <span className="section-index">03</span>
            <h2 id="about-title">About me<span className="accent">.</span></h2>
          </div>
          <p>
            I study Computer Science at Helwan University. Competitive programming taught me to start
            with the constraints. I bring that habit to backend work, whether I’m designing an API or
            thinking through what happens when a service fails.
          </p>
          <div className="education lift">
            <GraduationCap size={22} aria-hidden="true" />
            <div>
              <strong>Helwan University</strong>
              <p>B.Sc. Computer Science · Expected June 2027</p>
            </div>
          </div>
        </div>
        <div id="stack" className="skills vw">
          <h3 className="eyebrow">What I work with</h3>
          <dl>
            {skills.map(({ name, tools }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd><Stack items={tools} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Community({ animated }: { animated: boolean }) {
  const ref = useRef<HTMLDListElement>(null);
  const p = useCountUp(ref, animated);
  return (
    <section id="mentoring" className="section shell community" aria-labelledby="community-title">
      <div className="community-intro vw">
        <div>
          <p className="section-index">04 · Community &amp; mentorship</p>
          <h2 id="community-title" className="community-title">ICPC Helwan<span className="accent">.</span></h2>
          <p className="community-role">President · Head of Mentors · Technical Mentor</p>
        </div>
        <p className="community-description">
          I’ve coached <strong>more than 8 teams</strong> and prepared them for the Egyptian Collegiate
          Programming Contest (ECPC). I also lead mentor teams, plan the training curriculum, and
          teach graph algorithms, dynamic programming, and advanced data structures.
        </p>
      </div>
      <dl ref={ref} id="competitive" className="community-stats">
        {communityStats.map((s) => (
          <div key={s.label} className="lift vw">
            <dd>
              {s.count && s.value ? `${Math.round(s.value * p).toLocaleString("en-US")}${s.suffix}` : s.text}
              {!s.count && s.suffix && <span className="accent"> {s.suffix}</span>}
            </dd>
            <dt>{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="site-footer">
      <div className="shell">
        <p className="eyebrow">Contact</p>
        <h2 className="vw">Let’s talk<span className="accent">.</span></h2>
        <div className="footer-main">
          <a className="footer-email" href={`mailto:${links.email}`}>
            {links.email} <ArrowUpRight size={20} aria-hidden="true" />
          </a>
          <div className="footer-links">
            <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="text-link" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Mahmoud Alaa · Software Engineer</p>
          <a href="#top" className="text-link">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  const [mode, setMode] = useState<Mode>("animated");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(MODE_KEY);
      if (saved === "refined" || saved === "animated") setMode(saved);
    } catch { /* storage unavailable */ }
  }, []);

  const changeMode = useCallback((next: Mode) => {
    setMode(next);
    try { window.localStorage.setItem(MODE_KEY, next); } catch { /* storage unavailable */ }
  }, []);

  const animated = mode === "animated";

  return (
    <div className="site" data-mode={mode}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <PortfolioNav mode={mode} onModeChange={changeMode} />
      <main id="main-content" tabIndex={-1}>
        <Hero animated={animated} />
        <StackStrip animated={animated} />
        <Work animated={animated} />
        <Experience />
        <About />
        <Community animated={animated} />
      </main>
      <Contact />
    </div>
  );
}
