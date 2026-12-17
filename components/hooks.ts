"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export type Mode = "refined" | "animated";

export function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduce;
}

export function useInView(ref: RefObject<Element | null>, threshold = 0.3) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}

/** Progress 0→1 (eased) that runs once each time `active` turns on and the element scrolls into view. */
export function useCountUp(ref: RefObject<Element | null>, active: boolean, duration = 1400) {
  const [progress, setProgress] = useState(1);
  const inView = useInView(ref, 0.35);
  const reduce = useReducedMotion();
  const pending = useRef(false);
  const raf = useRef(0);

  // Arm the count when animation turns on; hide the final value only if it is still off screen.
  useEffect(() => {
    cancelAnimationFrame(raf.current);
    if (!active || reduce) { pending.current = false; setProgress(1); return; }
    const el = ref.current;
    const visible = el ? el.getBoundingClientRect().top < window.innerHeight : true;
    pending.current = true;
    if (!visible) setProgress(0);
  }, [active, reduce, ref]);

  // Run the count the first time the element is in view after being armed.
  useEffect(() => {
    if (!pending.current || !inView) return;
    pending.current = false;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / duration);
      setProgress(1 - Math.pow(1 - k, 3));
      if (k < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [inView, active, reduce, duration]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return progress;
}
