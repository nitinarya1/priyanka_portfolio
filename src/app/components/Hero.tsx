"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, FileText, Feather } from "lucide-react";
import { profile, stats, letterLines } from "../data";

function useRotatingRole(roles: string[]) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [erasing, setErasing] = useState(false);
  useEffect(() => {
    const full = roles[i];
    let t: ReturnType<typeof setTimeout>;
    if (!erasing && text === full) t = setTimeout(() => setErasing(true), 2400);
    else if (erasing && text.length > 0) t = setTimeout(() => setText(text.slice(0, -1)), 28);
    else if (erasing && text.length === 0)
      t = setTimeout(() => {
        setErasing(false);
        setI((i + 1) % roles.length);
      }, 280);
    else t = setTimeout(() => setText(full.slice(0, text.length + 1)), 60);
    return () => clearTimeout(t);
  }, [text, erasing, i, roles]);
  return text;
}

/** A parchment letter that writes itself, line by line, then pauses and starts over. */
function QuillLetter() {
  const [shown, setShown] = useState(0);
  const [chars, setChars] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t: ReturnType<typeof setTimeout>;
    if (reduce) {
      if (shown < letterLines.length) t = setTimeout(() => setShown(letterLines.length), 0);
    } else if (shown < letterLines.length) {
      const line = letterLines[shown];
      if (chars < line.length) t = setTimeout(() => setChars(chars + 1), 30);
      else t = setTimeout(() => { setShown(shown + 1); setChars(0); }, 450);
    } else {
      t = setTimeout(() => { setShown(0); setChars(0); }, 7000);
    }
    return () => clearTimeout(t);
  }, [shown, chars]);

  const done = shown >= letterLines.length;
  return (
    <div className="quill text-[1.12rem] sm:text-[1.2rem] leading-[1.75] min-h-[300px]" style={{ color: "var(--ink)" }} aria-label={letterLines.join(" ")}>
      <div aria-hidden>
        {letterLines.slice(0, shown).map((l, k) => (
          <p key={k} className={k === 0 ? "mb-2" : k === letterLines.length - 1 ? "mt-3" : ""} style={{ animation: "inkIn .4s ease" }}>{l}</p>
        ))}
        {!done && (
          <p className={shown === 0 ? "mb-2" : shown === letterLines.length - 1 ? "mt-3" : ""}>
            {letterLines[shown].slice(0, chars)}
            <span className="caret" />
          </p>
        )}
        <p
          className="display text-[1.6rem] mt-1 primary"
          style={{ opacity: done ? 1 : 0, transform: done ? "none" : "translateY(4px)", transition: "opacity .8s ease, transform .8s ease" }}
        >
          {profile.firstName}
        </p>
      </div>
    </div>
  );
}

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1500);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/** Footprints that walk across the page, one step after another, toward the next section. */
function Footsteps() {
  return (
    <div className="footsteps mt-16" aria-hidden>
      {Array.from({ length: 10 }, (_, k) => (
        <svg key={k} width="14" height="24" viewBox="0 0 14 24" style={{ animationDelay: `${k * 0.45}s` }}>
          <ellipse cx="7" cy="9" rx="5" ry="7" fill="currentColor" />
          <ellipse cx="7" cy="20" rx="3.6" ry="3.4" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

export default function Hero() {
  const role = useRotatingRole(profile.roles);

  return (
    <section id="top" className="relative pt-10 sm:pt-14 lg:pt-20 pb-6">
      <div className="wrap relative">
        <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-12 lg:gap-12 items-center">
          {/* intro */}
          <div className="reveal min-w-0">
            <span className="ribbon">Your letter has arrived · {profile.location.split(",")[0]}</span>
            <h1 className="display mt-6" style={{ fontSize: "clamp(3rem, 8.4vw, 5.6rem)" }}>
              <span className="gilded gilded-ink block">{profile.firstName}</span>
              <span className="gilded gilded-ink block">{profile.lastName}</span>
            </h1>
            <p className="caps text-[0.78rem] sm:text-[0.9rem] mt-6 min-h-[3.2em] sm:min-h-[1.6em]">
              <span className="metal">Currently · </span>
              <span>
                {role}
                <span className="caret" />
              </span>
            </p>

            <p className="mt-5 max-w-[540px] text-[1.12rem] sm:text-[1.18rem] muted leading-relaxed">{profile.tagline}</p>

            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#chronicles" className="btn btn-primary">Read the chronicles <ArrowDown size={15} /></a>
              <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-metal">
                <FileText size={15} /> Résumé
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn">LinkedIn</a>
            </div>
          </div>

          {/* the quill letter */}
          <div className="reveal w-full max-w-[560px] lg:max-w-[460px] mx-auto lg:mx-0 lg:justify-self-end" style={{ transitionDelay: "150ms" }}>
            <div className="panel p-7 sm:p-9 lg:rotate-[1.2deg]">
              <div className="flex items-center justify-between mb-5">
                <span className="caps text-[0.68rem] metal flex items-center gap-2"><Feather size={14} /> A letter, by quill</span>
                <span className="seal w-11 h-11 caps text-[0.62rem]" aria-hidden>{profile.initials}</span>
              </div>
              <QuillLetter />
            </div>
          </div>
        </div>

        {/* wax-seal stats, on one ledger strip */}
        <div className="panel mt-16 lg:mt-20 px-4 py-8 sm:px-8 reveal">
          <ul className="flex flex-wrap justify-center gap-y-8">
            {stats.map((s, k) => (
              <li
                key={s.label}
                className="flex flex-col items-center text-center px-2 basis-1/2 sm:basis-1/3 lg:basis-1/5"
              >
                <div className="seal w-[92px] h-[92px] sm:w-[104px] sm:h-[104px]" style={{ rotate: `${[-6, 4, -3, 7, -4][k]}deg` }}>
                  <span className="display text-[1.3rem] sm:text-[1.45rem] relative" style={{ color: "var(--on-primary)" }}>
                    <CountUp to={s.value} suffix={s.suffix} />
                  </span>
                </div>
                <span className="caps text-[0.64rem] mt-3 max-w-[140px] leading-snug muted">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <Footsteps />
      </div>
    </section>
  );
}
