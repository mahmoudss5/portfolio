"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Mode } from "./hooks";
import { links } from "./portfolio-content";

const sections = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Community", href: "#mentoring" },
  { label: "Contact", href: "#contact" },
];

function ModeSwitch({ mode, onChange }: { mode: Mode; onChange: (mode: Mode) => void }) {
  return (
    <div className="mode-switch" role="group" aria-label="Portfolio style">
      {(["refined", "animated"] as const).map((m) => (
        <button key={m} type="button" aria-pressed={mode === m} className={mode === m ? "is-active" : ""} onClick={() => onChange(m)}>
          {m === "refined" ? "Refined" : "Animated"}
        </button>
      ))}
    </div>
  );
}

export default function PortfolioNav({ mode, onModeChange }: { mode: Mode; onModeChange: (mode: Mode) => void }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="shell header-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">MA</span>
          <span>Mahmoud Alaa</span>
        </a>
        <nav id="primary-navigation" className="primary-nav" aria-label="Primary" data-open={open}>
          {sections.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="mobile-resume" href={links.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            Resume <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
        <div className="header-actions">
          <ModeSwitch mode={mode} onChange={onModeChange} />
          <a className="header-resume" href={links.resume} target="_blank" rel="noreferrer">
            Resume <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            ref={toggle}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
