"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
    <div className="quill text-[1.12rem] sm:text-[1.2rem] leading-[1.75] min-h-[270px]" style={{ color: "var(--ink)" }} aria-label={letterLines.join(" ")}>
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

// eight sparkles spaced around the portrait
const orbit = Array.from({ length: 8 }, (_, k) => {
  const a = (k / 8) * Math.PI * 2;
  return { x: 50 + Math.cos(a) * 52, y: 50 + Math.sin(a) * 54, s: k % 2 ? 0.7 : 1.15 };
});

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
    <section id="top" className="relative pt-10 sm:pt-16 pb-6">
      <div className="wrap relative">
        <div className="grid sm:grid-cols-[1fr_auto] gap-8 lg:gap-14 items-center">
          <div className="reveal">
            <span className="ribbon">Your letter has arrived · {profile.location.split(",")[0]}</span>
            <h1 className="display mt-6" style={{ fontSize: "clamp(3.2rem, 10vw, 6.4rem)" }}>
              <span className="gilded gilded-ink block">{profile.firstName}</span>
              <span className="gilded gilded-ink block">{profile.lastName}</span>
            </h1>
            <p className="caps text-[0.82rem] sm:text-[0.95rem] mt-6 min-h-[1.6em]">
              <span className="metal">Currently · </span>
              <span>
                {role}
                <span className="caret" />
              </span>
            </p>

            <p className="mt-6 max-w-[560px] text-[1.2rem] muted leading-relaxed">{profile.tagline}</p>

            <div className="flex flex-wrap gap-3 mt-9">
              <a href="#chronicles" className="btn btn-primary">Read the chronicles <ArrowDown size={15} /></a>
              <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-metal">
                <FileText size={15} /> Résumé
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn">LinkedIn</a>
            </div>
          </div>

          <div className="reveal flex flex-col items-center order-first sm:order-last justify-self-start sm:justify-self-end" style={{ transitionDelay: "150ms" }}>
            <div className="relative w-[124px] sm:w-[180px] lg:w-[230px]">
              <div className="orbit" aria-hidden>
                {orbit.map((o, k) => (
                  <i key={k} style={{ left: `${o.x}%`, top: `${o.y}%`, animationDelay: `${k * 0.4}s`, scale: `${o.s}` }} />
                ))}
              </div>
              <div className="portrait">
                <div className="portrait-inner">
                  <Image
                    src="/priyanka.webp"
                    alt={`Portrait of ${profile.name}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 124px, (max-width: 1024px) 180px, 230px"
                    className="object-cover"
                    style={{ objectPosition: "50% 28%" }}
                  />
                </div>
              </div>
            </div>
            <div className="plaque !px-3 !py-1 -mt-4 relative z-[1]">
              <span className="caps text-[0.58rem] sm:text-[0.62rem]">{profile.name}</span>
              <span className="quill text-[0.8rem] sm:text-[0.88rem] leading-tight whitespace-nowrap">of House <span className="house-name" /></span>
            </div>
          </div>
        </div>

        {/* the quill letter */}
        <div className="reveal max-w-[660px] mx-auto mt-20">
          <div className="panel p-7 sm:p-10 rotate-[-0.6deg]">
            <div className="flex items-center justify-between mb-5">
              <span className="caps text-[0.68rem] metal flex items-center gap-2"><Feather size={14} /> A letter, by quill</span>
              <span className="seal w-11 h-11 caps text-[0.62rem]" aria-hidden>{profile.initials}</span>
            </div>
            <QuillLetter />
          </div>
        </div>

        {/* wax-seal stats */}
        <ul className="mt-20 flex flex-wrap justify-center gap-y-8 gap-x-6 sm:gap-x-10">
          {stats.map((s, k) => (
            <li
              key={s.label}
              className="flex flex-col items-center text-center reveal w-[140px] sm:w-[150px]"
              style={{ transitionDelay: `${k * 90}ms` }}
            >
              <div className="seal w-[118px] h-[118px] sm:w-[132px] sm:h-[132px]" style={{ rotate: `${[-6, 4, -3, 7, -4][k]}deg` }}>
                <span className="display text-[1.55rem] sm:text-[1.8rem] relative" style={{ color: "var(--on-primary)" }}>
                  <CountUp to={s.value} suffix={s.suffix} />
                </span>
              </div>
              <span className="caps text-[0.68rem] mt-3 max-w-[150px] leading-snug muted">{s.label}</span>
            </li>
          ))}
        </ul>

        <Footsteps />
      </div>
    </section>
  );
}
