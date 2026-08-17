"use client";

import Image from "next/image";
import {motion, useScroll, useSpring} from "framer-motion";
import {
    ArrowDownRight,
    ArrowUpRight,
    Braces,
    Check,
    ChevronRight,
    Code2,
    Database,
    Mail,
    MapPin,
    Menu,
    Network,
    Server,
    Terminal,
    X
} from "lucide-react";
import {useEffect, useState} from "react";

const links = {
    github: "https://github.com/mahmoudss5",
    linkedin: "https://linkedin.com/in/hmoudalaa",
    email: "mailto:mahmood444e@gmail.com"
};
const fade = {
    initial: {opacity: 0, y: 18},
    whileInView: {opacity: 1, y: 0},
    viewport: {once: true, margin: "-80px"},
    transition: {duration: .6}
};
const navItems = [["About", "about"], ["Experience", "experience"], ["CP", "competitive"], ["Mentoring", "mentoring"], ["Contact", "contact"]] as const;
const Github = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="currentColor"
                                                              aria-hidden="true">
    <path
        d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.23c-3.24.7-3.92-1.37-3.92-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.26 3.39.97.1-.75.4-1.26.74-1.55-2.59-.3-5.31-1.3-5.31-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.05 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.76.11 3.05a4.46 4.46 0 0 1 1.19 3.09c0 4.4-2.73 5.37-5.32 5.66.42.36.79 1.07.79 2.17v3.22c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z"/>
</svg>;
const Linkedin = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="currentColor"
                                                                aria-hidden="true">
    <path
        d="M5.3 7.8H1V21h4.3V7.8ZM3.15 1A2.5 2.5 0 1 0 3.2 6a2.5 2.5 0 0 0-.05-5ZM21 13.43c0-3.98-2.12-5.83-4.95-5.83a4.27 4.27 0 0 0-3.88 2.14V7.8H7.88V21h4.29v-6.53c0-1.72.32-3.39 2.46-3.39 2.1 0 2.13 1.97 2.13 3.5V21H21v-7.57Z"/>
</svg>;

function SectionHead({no, label, title}: { no: string; label: string; title: string }) {
    return <motion.div {...fade} className="section-head"><p className="eyebrow"><span>{no}.</span> {label}</p>
        <h2>{title}</h2></motion.div>;
}

function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("");
    useEffect(() => {
        const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
        const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id)), {rootMargin: "-35% 0px -55%"});
        sections.forEach(section => observer.observe(section));
        return () => observer.disconnect();
    }, []);
    return <header className="nav-wrap">
        <nav className="nav shell"><a href="#top" className="logo" aria-label="Home">MA<span>.</span></a>
            <div className="nav-links">{navItems.map(([x, id]) => <a key={id} className={active === id ? "active" : ""}
                                                                     href={`#${id}`}>{x}</a>)}</div>
            <a className="resume" href="/Mahmoud-Alaa-CV.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight
                size={14}/></a>
            <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open}
                    aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
        </nav>
        {open && <motion.div initial={{opacity: 0, y: -10}} animate={{opacity: 1, y: 0}}
                             className="mobile-nav">{navItems.map(([x, id]) => <a key={id} href={`#${id}`}
                                                                                  onClick={() => setOpen(false)}>{x}</a>)}<a
            href="/Mahmoud-Alaa-CV.pdf" target="_blank" rel="noreferrer">Resume ↗</a></motion.div>}</header>;
}

function Hero() {
    return <section id="top" className="hero shell">
        <motion.div initial={{opacity: 0, y: 24}} animate={{opacity: 1, y: 0}} transition={{duration: .7}}
                    className="hero-copy"><p className="intro"><span/> Backend Engineer · Cairo, Egypt</p>
            <h1>Mahmoud <em>Alaa.</em></h1><h2>I build reliable systems and <span>solve hard problems.</span></h2><p
                className="lede">Backend Developer, Competitive Programmer, and ICPC Coach focused on distributed
                systems, algorithmic thinking, and engineering that holds up in production.</p><p
                className="stack-line">JAVA <i/> SPRING BOOT <i/> .NET <i/> FASTAPI <i/> DISTRIBUTED SYSTEMS</p>
            <div className="hero-actions"><a href="#work" className="primary">Explore my work <ArrowDownRight
                size={17}/></a><a href={links.linkedin} target="_blank" rel="noreferrer"
                                  className="secondary">LinkedIn <ArrowUpRight size={15}/></a></div>
            <div className="hero-meta">
                <div className="socials"><a href={links.github} target="_blank" rel="noreferrer"
                                            aria-label="GitHub"><Github/></a><a href={links.linkedin} target="_blank"
                                                                                rel="noreferrer"
                                                                                aria-label="LinkedIn"><Linkedin/></a><a
                    href={links.email} aria-label="Email"><Mail/></a></div>
                <div className="location"><MapPin size={13}/> Cairo, EG <span>UTC+3</span></div>
            </div>
        </motion.div>
        <motion.div initial={{opacity: 0, clipPath: "inset(0 0 100% 0)"}}
                    animate={{opacity: 1, clipPath: "inset(0 0 0% 0)"}} transition={{duration: 1, delay: .15}}
                    className="portrait-wrap">
            <div className="portrait-grid"/>
            <div className="orbit orbit-a"/>
            <div className="orbit orbit-b"/>
            <span className="cross cross-a">+</span><span className="cross cross-b">+</span>
            <div className="coords">SYSTEM / MA-01<br/>STATUS / ONLINE</div>
            <Image src="/mahmoud.png" alt="Mahmoud Alaa, backend engineer and ICPC coach" fill priority
                   sizes="(max-width: 800px) 90vw, 45vw" className="portrait"/>
            <div className="terminal"><b>OPERATING
                PRINCIPLES</b><br/>&gt; build<br/>&gt; solve<br/>&gt; teach<br/>&gt; repeat<span>_</span></div>
            <div className="role-tag"><span/> OPEN TO ENGINEERING ROLES</div>
        </motion.div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><i/><ArrowDownRight size={14}/></a>
    </section>;
}

const stats = [["2000+", "Problems solved"], ["Specialist", "Codeforces"], ["1×", "ECPC finalist · 2025"], ["500+", "Students mentored"]];

function About() {
    const rows = [["Backend Developer", "Java · Spring Boot · .NET · FastAPI"], ["Competitive Programmer", "Codeforces Specialist · 2000+ Problems"], ["Instructor & Coach", "Competitive Programming · Algorithms"], ["Head of Mentors", "ICPC Helwan Community"]];
    return <>
        <section id="about" className="section shell about">
            <div><SectionHead no="01" label="ABOUT" title="Engineering, problem solving & mentorship."/>
                <motion.p {...fade} className="body-copy">I&apos;m a Computer Science student at Helwan University and a
                    backend developer interested in scalable systems, distributed architecture, and software that stays
                    reliable under pressure. Beyond building, I compete, coach, and help others sharpen the way they
                    solve problems.
                </motion.p>
            </div>
            <motion.div {...fade} className="about-rows">{rows.map((r, i) => <div className="about-row" key={r[0]}><span
                className="row-no">0{i + 1}</span>
                <div><h3>{r[0]}</h3><p>{r[1]}</p></div>
                <ArrowUpRight/></div>)}</motion.div>
        </section>
        <motion.section {...fade} className="stats shell">{stats.map((s, i) => <div key={s[0]} className="stat"><span
            className="stat-index">0{i + 1}</span><strong>{s[0]}</strong><p>{s[1]}</p></div>)}</motion.section>
    </>;
}

function Competitive() {
    const topics = ["Graphs", "Dynamic Programming", "Data Structures", "Segment Trees", "SCC", "Hashing", "KMP", "Algorithms"];
    return <section id="competitive" className="section shell cp">
        <div><SectionHead no="02" label="COMPETITIVE PROGRAMMING" title="Solving problems. Building skills."/>
            <motion.p {...fade} className="body-copy">Competitive programming trained me to break ambiguity into
                smaller, solvable pieces—a mindset I bring directly to system design and backend engineering.
            </motion.p>
            <motion.div {...fade} className="pills">{topics.map(x => <span key={x}>{x}</span>)}</motion.div>
        </div>
        <motion.div {...fade} className="rating-panel">
            <div className="panel-top"><span>CODEFORCES / PROFILE</span><span className="live"><i/> ACTIVE</span></div>
            <div className="rating-main">
                <div><span className="muted-label">CURRENT LEVEL</span><strong>Specialist</strong><p>Rating 1400+</p>
                </div>
                <Code2 size={36}/></div>
            <svg viewBox="0 0 500 120" role="img" aria-label="Abstract upward rating graph">
                <path className="graph-grid" d="M0 25H500M0 65H500M0 105H500"/>
                <path className="graph"
                      d="M0 105 C45 92,60 98,100 78 S165 90,210 58 S270 70,310 40 S380 55,420 27 S465 35,500 10"/>
                <circle cx="500" cy="10" r="4"/>
            </svg>
            <div className="achievements">
                <div><strong>2025</strong><span>ECPC Finalist</span></div>
                <div><strong>15+</strong><span>Students coached</span></div>
                <div><strong>2000+</strong><span>Problems solved</span></div>
            </div>
        </motion.div>
    </section>;
}

function Mentoring() {
    return <section id="mentoring" className="section mentoring">
        <div className="shell"><SectionHead no="03" label="MENTORING" title="Teaching. Mentoring. Growing together."/>
            <div className="mentor-grid">
                <motion.div {...fade} className="mentor-title"><p>CURRENT ROLE</p><h3>Head of Mentors<br/><span>& Instructor</span>
                </h3><p className="community">ICPC Helwan Community</p></motion.div>
                <motion.div {...fade} className="mentor-count">
                    <div><strong>500<span>+</span></strong><p>Students mentored</p></div>
                    <div className="coached-count"><strong>15<span>+</span></strong><p>Students coached</p></div>
                </motion.div>
                <motion.div {...fade}
                            className="mentor-list">{["Competitive Programming Instructor", "Algorithms & Data Structures", "ECPC Team Coaching", "Mentor Team Leadership"].map(x =>
                    <div key={x}><Check size={15}/><span>{x}</span></div>)}</motion.div>
            </div>
            <motion.p {...fade} className="mentor-note">The goal isn&apos;t only to solve difficult problems—it&apos;s
                to teach people how to think through them independently.
            </motion.p>
        </div>
    </section>
}

const tech = [{
    name: "Backend",
    icon: Server,
    items: ["Java", "Spring Boot", ".NET", "FastAPI", "Python"]
}, {
    name: "Distributed Systems",
    icon: Network,
    items: ["Kafka", "Redis", "WebSocket", "Spring Cloud"]
}, {name: "Databases", icon: Database, items: ["PostgreSQL", "MySQL", "SQL Server"]}, {
    name: "DevOps",
    icon: Terminal,
    items: ["Docker", "Git", "GitHub Actions", "Azure", "Linux"]
}];

function TechGroup({group, index}: { group: typeof tech[number]; index: number }) {
    const Icon = group.icon;
    return <motion.div key={group.name} {...fade} className="tech-row">
        <div className="tech-name"><span className="tech-index">0{index + 1}</span><Icon
            aria-hidden="true"/><span>{group.name}</span></div>
        <div className="pills tech-pills">{group.items.map(item => <span
            key={`${group.name}-${item}`}>{item}</span>)}</div>
    </motion.div>;
}

function TechStack() {
    return <section id="stack" className="section shell"><SectionHead no="04" label="TECH STACK"
                                                                      title="Technologies I work with"/>
        <div className="tech-groups">{tech.map((group, index) => <TechGroup key={group.name} group={group}
                                                                            index={index}/>)}</div>
    </section>
}

type Job = {
    date: string;
    company: string;
    role: string;
    desc: string;
    tags: string;
};

function ExperienceItem({job, index}: { job: Job; index: number }) {
    return <motion.article {...fade} className="job">
        <div className="job-grid">
            <div className="job-date">{job.date}</div>
            <span className="timeline-dot"/>
            <div><p className="company">{job.company}</p><h3>{job.role}</h3><p
                className="job-desc">{job.desc}</p><p className="job-tags">{job.tags}</p></div>
            <span className="job-no">0{index + 1}</span>
        </div>
    </motion.article>;
}

function Experience() {
    const jobs: Job[] = [{
        date: "JUL 2026 — PRESENT",
        company: "Infinity X Solutions",
        role: "Python Backend Developer Intern",
        desc: "Production APIs, async data pipelines, background tasks, and AI-powered document processing.",
        tags: "FastAPI · PostgreSQL · Celery · AI APIs · GitHub Actions"
    }, {
        date: "JUL — AUG 2026",
        company: "EJADA",
        role: "Software Engineering Intern",
        desc: "Enterprise CRM backend development in a Microsoft Dynamics environment.",
        tags: "C# · Enterprise Systems · Microsoft Dynamics"
    }];
    return <section id="experience" className="section shell"><SectionHead no="05" label="EXPERIENCE"
                                                                           title="Where I've worked."/>
        <div className="timeline">{jobs.map((job, index) =>
            <ExperienceItem key={job.company} job={job} index={index}/>)}</div>
    </section>
}

const projects = [{
    n: "01",
    name: "PS Tracker",
    desc: "Production ICPC coaching platform with live progress tracking and real-time presence.",
    tech: "Spring Boot · PostgreSQL · Redis · WebSocket · Docker · Azure"
}, {
    n: "02",
    name: "University Microservices",
    desc: "Distributed backend platform with service discovery, messaging, and layered rate limiting.",
    tech: "Java · Spring Cloud · Kafka · Redis · Docker"
}, {
    n: "03",
    name: "CarRentalDB",
    desc: "Clean Architecture rental platform with secure APIs and real-time UI updates.",
    tech: ".NET · SQL Server · SignalR · React"
}];

function ProjectCard({project}: { project: typeof projects[number] }) {
    return <motion.a {...fade} href={links.github} target="_blank" rel="noreferrer" className="project">
        <div className="project-top">
            <div className="project-no">PROJECT / {project.n}</div>
            <span>BACKEND SYSTEM</span>
        </div>
        <Braces/><h3>{project.name}</h3><p>{project.desc}</p><span>{project.tech}</span>
        <div className="project-link">View project <ArrowUpRight size={17}/></div>
    </motion.a>;
}

function Work() {
    return <section id="work" className="section shell"><SectionHead no="06" label="SELECTED WORK"
                                                                     title="Systems I've built."/>
        <div className="projects">{projects.map(project =>
            <ProjectCard key={project.name} project={project}/>)}</div>
    </section>
}

function Contact() {
    return <section id="contact" className="section contact">
        <div className="shell">
            <motion.p {...fade} className="eyebrow"><span>07.</span> CONTACT</motion.p>
            <motion.div {...fade} className="contact-grid">
                <div><h2>Let&apos;s build something<br/><em>great together.</em></h2><p>Have a project, opportunity, or
                    interesting engineering problem? I&apos;d love to hear about it.</p></div>
                <div className="contact-links"><a href={links.email}><span><Mail/>Email</span><ArrowUpRight/></a><a
                    href={links.linkedin} target="_blank"><span><Linkedin/>LinkedIn</span><ArrowUpRight/></a><a
                    href={links.github} target="_blank"><span><Github/>GitHub</span><ArrowUpRight/></a></div>
            </motion.div>
        </div>
    </section>
}

export default function Portfolio() {
    const {scrollYProgress} = useScroll();
    const progress = useSpring(scrollYProgress, {stiffness: 120, damping: 28, mass: .25});
    return <main><a className="skip-link" href="#about">Skip to content</a>
        <motion.div className="scroll-progress" style={{scaleX: progress}}/>
        <Navbar/><Hero/><About/><Competitive/><Mentoring/><TechStack/><Experience/><Work/><Contact/>
        <footer className="shell"><a href="#top" className="logo">MA<span>.</span></a><p>© 2026 Mahmoud Alaa · Backend
            Engineer</p><a href="#top">Back to top <ChevronRight size={14}/></a></footer>
    </main>
}
