"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Diagram } from "./portfolio-content";
import { useInView, useReducedMotion } from "./hooks";

const STEP_MS = 4200;

function segmentPath([x1, y1]: [number, number], [x2, y2]: [number, number], head?: boolean) {
  const h = head ? 4 : 0;
  if (y1 === y2) {
    const dir = Math.sign(x2 - x1);
    return `M ${x1} ${y1} L ${x2 - dir * h} ${y2}`;
  }
  const dir = Math.sign(y2 - y1);
  return `M ${x1} ${y1} L ${x2} ${y2 - dir * h}`;
}

export default function ArchitectureDiagram({ diagram, animated }: { diagram: Diagram; animated: boolean }) {
  const n = diagram.steps.length;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [seq, setSeq] = useState(0);
  const reduce = useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const inView = useInView(hostRef, 0.3);
  const autoStarted = useRef(false);

  const go = (next: number, play: boolean) => {
    setStep(next);
    setPlaying(play);
    setSeq((s) => s + 1);
  };

  // Animated mode: start the walkthrough the first time the diagram is seen.
  useEffect(() => {
    if (!animated) { autoStarted.current = false; setPlaying(false); setStep(0); return; }
    if (inView && !autoStarted.current && !reduce) { autoStarted.current = true; go(1, true); }
  }, [animated, inView, reduce]);

  useEffect(() => {
    if (!playing || reduce) return;
    const t = window.setTimeout(() => go((step % n) + 1, true), STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, step, seq, n, reduce]);

  const isOn = (on: number[]) => step > 0 && on.includes(step);
  const state = (on: number[]) => (step === 0 ? "" : isOn(on) ? " is-on" : " is-off");
  const current = step > 0 ? diagram.steps[step - 1] : null;
  const headId = `${diagram.id}-head`;

  return (
    <div className="diagram-panel">
      <div className="diagram-bar">
        <p className="eyebrow diagram-eyebrow"><span className="dot" aria-hidden="true" />How it works · architecture</p>
        <div className="diagram-controls">
          <button type="button" className={`pill${step === 0 ? " is-active" : ""}`} aria-pressed={step === 0} onClick={() => go(0, false)}>
            Overview
          </button>
          <button type="button" className="icon-button" aria-label="Previous step" onClick={() => go(step <= 1 ? n : step - 1, false)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          {!reduce && (
            <button type="button" className="play-button" onClick={() => (playing ? setPlaying(false) : go((step % n) + 1, true))}>
              {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              {playing ? "Pause" : "Play walkthrough"}
            </button>
          )}
          <button type="button" className="icon-button" aria-label="Next step" onClick={() => go((step % n) + 1, false)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="diagram-scroll">
        <div ref={hostRef} className="diagram" role="img" aria-label={diagram.summary} style={{ width: diagram.width, height: diagram.height }}>
          {diagram.band && (
            <>
              <div className={`dg-band${state(diagram.band.on)}`} style={{ left: diagram.band.x, top: diagram.band.y, width: diagram.band.w, height: diagram.band.h }} />
              <span className={`dg-label${state(diagram.band.on)}`} style={{ left: diagram.band.x + 12, top: diagram.band.y + 8 }}>{diagram.band.label}</span>
            </>
          )}
          <svg className="dg-edges" width={diagram.width} height={diagram.height} viewBox={`0 0 ${diagram.width} ${diagram.height}`} aria-hidden="true">
            <defs>
              <marker id={headId} orient="auto" markerWidth="5" markerHeight="5" refX="2" refY="2" overflow="visible">
                <path d="M0 0 L4 2 L0 4 Z" className="dg-head" />
              </marker>
              <marker id={`${headId}-on`} orient="auto" markerWidth="5" markerHeight="5" refX="2" refY="2" overflow="visible">
                <path d="M0 0 L4 2 L0 4 Z" className="dg-head is-on" />
              </marker>
            </defs>
            {diagram.segments.map((s, i) => (
              <path
                key={i}
                d={segmentPath(s.from, s.to, s.head)}
                className={`dg-edge${state(s.on)}`}
                markerEnd={s.head ? `url(#${headId}${isOn(s.on) ? "-on" : ""})` : undefined}
              />
            ))}
          </svg>
          {diagram.nodes.map((node) => (
            <div
              key={node.title}
              className={`dg-node${node.variant ? ` dg-node--${node.variant}` : ""}${state(node.on)}`}
              style={{ left: node.x, top: node.y, width: node.w, height: node.h }}
            >
              <span><b>{node.title}</b><small>{node.sub}</small></span>
            </div>
          ))}
          {diagram.labels.map((label) => (
            <span key={label.text} className={`dg-label${state(label.on)}`} style={{ left: label.x, top: label.y, width: label.w }}>{label.text}</span>
          ))}
          {!reduce && step > 0 && diagram.segments.filter((s) => s.on.includes(step)).map((s, i) => {
            const dx = s.to[0] - s.from[0];
            const dy = s.to[1] - s.from[1];
            return (
              <span
                key={`${step}-${i}`}
                className="dg-packet"
                aria-hidden="true"
                style={{
                  left: s.from[0] - 4,
                  top: s.from[1] - 4,
                  ["--dx" as string]: `${dx}px`,
                  ["--dy" as string]: `${dy}px`,
                  ["--t" as string]: `${Math.max(0.9, Math.max(Math.abs(dx), Math.abs(dy)) / 170).toFixed(2)}s`,
                }}
              />
            );
          })}
        </div>
      </div>

      <ol className="step-list">
        {diagram.steps.map((s, i) => (
          <li key={s.title}>
            <button type="button" className={`pill${step === i + 1 ? " is-active" : ""}`} aria-pressed={step === i + 1} onClick={() => go(i + 1, false)}>
              <span className="pill-num">0{i + 1}</span> {s.title}
            </button>
          </li>
        ))}
      </ol>

      <div className="step-caption" aria-live="polite">
        <p className="eyebrow step-count">{current ? `Step ${step} of ${n}` : "Overview"}</p>
        <p className="step-title">{current ? current.title : "The whole system"}</p>
        <p className="step-text">{current ? current.text : diagram.summary}</p>
        {playing && !reduce && <span key={seq} className="step-progress" style={{ animationDuration: `${STEP_MS}ms` }} aria-hidden="true" />}
      </div>
    </div>
  );
}
