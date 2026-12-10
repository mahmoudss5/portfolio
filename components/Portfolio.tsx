import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Clock3,
  Gauge,
  GraduationCap,
  Layers3,
  MapPin,
  Network,
  Server,
} from "lucide-react";
import type { ReactNode } from "react";
import portrait from "@/public/mahmoud-portrait.webp";
import PortfolioNav from "./PortfolioNav";
import { currentJob, experience, links, psTracker, skills, taskFlow, universitySystem } from "./portfolio-content";

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack" aria-label="Technologies" role="list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function Hero() {
  return (
    <section className="hero shell" id="top" aria-labelledby="name">
      <div className="hero-copy">
        <p className="eyebrow hero-role"><span /> Software Engineer</p>
        <h1 id="name">Mahmoud <em>Alaa<span>.</span></em></h1>
        <p className="hero-intro">
          I build backend systems and coach competitive programmers. At Siyaq, I work on Laravel
          APIs. I built PS Tracker to help ICPC coaches track trainee progress.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore my work <ArrowDownRight size={18} aria-hidden="true" />
          </a>
          <a className="button button-quiet" href="#contact">
            Get in touch <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="hero-profile">
        <figure className="portrait-card">
          <div className="portrait-window">
            <Image
              src={portrait}
              alt="Mahmoud Alaa wearing his ACPC shirt"
              fill
              preload
              unoptimized
              className="portrait-image"
            />
          </div>
          <figcaption>
            <MapPin size={15} aria-hidden="true" />
            Cairo, Egypt
          </figcaption>
        </figure>
        <a className="current-role" href="#experience">
          <span className="status-dot" aria-hidden="true" />
          <span>
            <span className="eyebrow">Currently at {currentJob.company}</span>
            <strong>{currentJob.role}</strong>
          </span>
          <ArrowDownRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function FeaturedProject() {
  return (
    <article className="featured-project">
      <div className="featured-copy">
        <p className="eyebrow project-kind">{psTracker.kind}</p>
        <h3>{psTracker.title}</h3>
        <p className="project-description">{psTracker.description}</p>
        <Stack items={psTracker.stack} />
        <div className="featured-links">
          <a className="button button-light" href={psTracker.url} target="_blank" rel="noreferrer">
            Live site <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="text-link" href={psTracker.repository} target="_blank" rel="noreferrer" aria-label="PS Tracker on GitHub">
            Source code <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="benchmark-frame">
        <div className="benchmark">
          <div className="benchmark-title">
            <Gauge size={18} aria-hidden="true" /> k6 load test
          </div>
          <dl className="benchmark-metrics">
            {psTracker.benchmark.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

type SupportingProject = typeof taskFlow | typeof universitySystem;

function ProjectCard({ project, diagram }: { project: SupportingProject; diagram: ReactNode }) {
  return (
    <article className="project-card">
      {diagram}
      <div className="project-card-copy">
        <p className="eyebrow project-kind">{project.kind}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <Stack items={project.stack} />
        <div className="project-highlights">
          <h4>Engineering details</h4>
          <dl>
            {project.highlights.map(({ title, description }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <a className="text-link" href={project.repository} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
          Source code <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section id="work" className="section shell" aria-labelledby="work-title">
      <div className="section-heading work-heading">
        <h2 id="work-title">Selected work<span>.</span></h2>
        <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
          GitHub profile <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <FeaturedProject />
      <div className="project-grid">
        <ProjectCard
          project={taskFlow}
          diagram={
            <div className="diagram scheduler" aria-hidden="true">
              <div className="diagram-node"><Clock3 size={17} /> Jobs</div>
              <ArrowRight className="diagram-arrow" size={19} />
              <div className="diagram-node diagram-node-emphasis"><Layers3 size={17} /> Kafka</div>
              <ArrowRight className="diagram-arrow" size={19} />
              <div className="diagram-node"><Server size={17} /> Workers</div>
            </div>
          }
        />
        <ProjectCard
          project={universitySystem}
          diagram={
            <div className="diagram university" aria-hidden="true">
              <div className="diagram-node diagram-node-emphasis gateway"><Network size={17} /> API Gateway</div>
              <div className="diagram-branches">
                <div className="diagram-node">Identity</div>
                <div className="diagram-node">Academics</div>
                <div className="diagram-node">Comms</div>
              </div>
            </div>
          }
        />
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section shell experience" aria-labelledby="experience-title">
      <div className="section-heading">
        <h2 id="experience-title">Experience<span>.</span></h2>
      </div>
      <ol className="job-list" role="list">
        {experience.map((job) => (
          <li className="job" key={job.company}>
            <p className="job-period eyebrow">{job.period}</p>
            <div className="job-main">
              <div className="job-company">
                <p>{job.company}</p>
                {job.current && <span className="current-tag">Current</span>}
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
    <section id="about" className="section about-band" aria-labelledby="about-title">
      <div className="shell about-grid">
        <div className="about-copy">
          <h2 id="about-title">About me<span>.</span></h2>
          <p>
            I study Computer Science at Helwan University. Competitive programming taught me to start
            with the constraints. I bring that habit to backend work, whether I’m designing an API or
            thinking through what happens when a service fails.
          </p>
          <div className="education">
            <GraduationCap size={21} aria-hidden="true" />
            <div>
              <strong>Helwan University</strong>
              <p>B.Sc. Computer Science · Expected June 2027</p>
            </div>
          </div>
        </div>
        <div id="stack" className="skills">
          <h3>What I work with</h3>
          <dl>
            {skills.map(({ name, tools }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="mentoring" className="section shell community" aria-labelledby="community-title">
      <div className="community-copy">
        <p className="eyebrow">Community & mentorship</p>
        <h2 id="community-title">ICPC Helwan<span>.</span></h2>
        <p className="community-role">President · Head of Mentors · Technical Mentor</p>
        <p className="community-description">
          I’ve coached <strong>more than 8 teams</strong> and prepared them for the Egyptian Collegiate
          Programming Contest (ECPC). I also lead mentor teams, plan the training curriculum, and
          teach graph algorithms, dynamic programming, and advanced data structures.
        </p>
      </div>
      <dl id="competitive" className="community-stats">
        <div><dt>Trainees in the community</dt><dd>700+</dd></div>
        <div><dt>Programming problems solved</dt><dd>3,000+</dd></div>
        <div><dt>Codeforces rating</dt><dd>Specialist <span>1400+</span></dd></div>
        <div><dt>ECPC finalist</dt><dd>2025</dd></div>
      </dl>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let’s talk<span>.</span></h2>
            <a className="footer-email" href={`mailto:${links.email}`}>
              {links.email} <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </div>
          <div className="footer-links">
            <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Mahmoud Alaa <span>· Software Engineer</span></p>
          <a href="#top" className="text-link">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <PortfolioNav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Work />
        <Experience />
        <About />
        <Community />
      </main>
      <Contact />
    </>
  );
}
