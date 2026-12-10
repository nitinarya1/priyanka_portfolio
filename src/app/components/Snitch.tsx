"use client";
import { useEffect, useRef, useState } from "react";
import { toast } from "./Toast";

const HOUSE_NAMES: Record<string, string> = {
  gryffindor: "Gryffindor",
  slytherin: "Slytherin",
  ravenclaw: "Ravenclaw",
  hufflepuff: "Hufflepuff",
};

/**
 * The Golden Snitch: every so often it darts across the screen on a wavy path.
 * Catch it (click or tap) for house points. Skipped entirely for reduced motion.
 */
export default function Snitch() {
  const ref = useRef<HTMLButtonElement>(null);
  const [flying, setFlying] = useState(false);
  const [pop, setPop] = useState<{ x: number; y: number; id: number } | null>(null);
  const caught = useRef(false);
  const pos = useRef({ x: 0, y: 0 });
  const flyAgain = useRef<() => void>(() => {});

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;

    const fly = () => {
      const el = ref.current;
      if (!el) return;
      caught.current = false;
      setFlying(true);
      const W = window.innerWidth;
      const H = window.innerHeight;
      const ltr = Math.random() > 0.5;
      const baseY = H * (0.2 + Math.random() * 0.5);
      const amp = 40 + Math.random() * 70;
      const freq = 2 + Math.random() * 2.5;
      const dur = 6500 + Math.random() * 2500;
      const start = performance.now();

      const step = (now: number) => {
        if (caught.current) return;
        const p = (now - start) / dur;
        if (p >= 1) {
          setFlying(false);
          timer = setTimeout(fly, 16000 + Math.random() * 14000);
          return;
        }
        // eased horizontal travel with little hesitations, the way it darts and hovers
        const ease = p + Math.sin(p * Math.PI * 6) * 0.025;
        const x = ltr ? -70 + (W + 140) * ease : W + 70 - (W + 140) * ease;
        const y = baseY + Math.sin(p * Math.PI * freq) * amp + Math.sin(p * Math.PI * 13) * 8;
        pos.current = { x, y };
        const tilt = Math.cos(p * Math.PI * freq) * 14;
        el.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg) scaleX(${ltr ? 1 : -1})`;
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    flyAgain.current = () => {
      clearTimeout(timer);
      timer = setTimeout(fly, 20000 + Math.random() * 10000);
    };
    timer = setTimeout(fly, 5000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, []);

  const catchIt = () => {
    caught.current = true;
    setFlying(false);
    setPop({ x: pos.current.x + 32, y: pos.current.y + 20, id: Date.now() });
    const house = HOUSE_NAMES[document.documentElement.dataset.house || ""] || "Gryffindor";
    toast({ title: "You caught the Snitch!", body: `150 points to ${house}` });
    setTimeout(() => setPop(null), 800);
    if (ref.current) ref.current.style.transform = "translate(-200px, -200px)";
    // it gets away again a little later
    flyAgain.current();
  };

  return (
    <>
      <button
        ref={ref}
        onClick={catchIt}
        className="snitch"
        aria-label="Catch the Golden Snitch"
        tabIndex={flying ? 0 : -1}
        style={{ visibility: flying ? "visible" : "hidden", transform: "translate(-200px, -200px)" }}
      >
        <svg viewBox="0 0 64 40" width="64" height="40" aria-hidden>
          <defs>
            <radialGradient id="snitch-gold" cx="38%" cy="35%" r="65%">
              <stop offset="0" stopColor="#fff4c2" />
              <stop offset=".45" stopColor="#f2c54b" />
              <stop offset="1" stopColor="#a8771a" />
            </radialGradient>
          </defs>
          {/* wings: thin, veined, silvery */}
          <g className="wing l">
            <path d="M24 20 C17 9 7 5 1 7 C5 10 9 12 12 14 C7 14 4 16 3 18 C9 18 16 19 24 21 Z" fill="#f4f1e8" fillOpacity=".85" stroke="#cdbf96" strokeWidth=".6" />
            <path d="M23 20 C16 14 9 11 4 9 M22 20.5 C15 17 9 16 6 16" stroke="#cdbf96" strokeWidth=".4" fill="none" />
          </g>
          <g className="wing r">
            <path d="M40 20 C47 9 57 5 63 7 C59 10 55 12 52 14 C57 14 60 16 61 18 C55 18 48 19 40 21 Z" fill="#f4f1e8" fillOpacity=".85" stroke="#cdbf96" strokeWidth=".6" />
            <path d="M41 20 C48 14 55 11 60 9 M42 20.5 C49 17 55 16 58 16" stroke="#cdbf96" strokeWidth=".4" fill="none" />
          </g>
          {/* golden ball with engraved lines */}
          <circle cx="32" cy="21" r="8.5" fill="url(#snitch-gold)" stroke="#8a6212" strokeWidth=".7" />
          <path d="M24.5 19 C28 22 36 22 39.5 19 M26 25.5 C29 23.5 35 23.5 38 25.5 M32 12.5 C30 16 30 26 32 29.5" stroke="#8a6212" strokeWidth=".6" fill="none" opacity=".8" />
        </svg>
      </button>
      {pop && <span key={pop.id} className="snitch-pop" style={{ left: pop.x, top: pop.y }} aria-hidden />}
    </>
  );
}
