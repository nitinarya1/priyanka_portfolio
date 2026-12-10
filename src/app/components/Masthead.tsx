"use client";
import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Menu, X, Check, WandSparkles } from "lucide-react";
import { profile } from "../data";
import Crest from "./Crest";

const nav = [
  { href: "#chronicles", label: "Chronicles" },
  { href: "#next-chapter", label: "Next Chapter" },
  { href: "#enchantments", label: "Projects" },
  { href: "#spellbook", label: "Spellbook" },
  { href: "#academy", label: "Academy" },
  { href: "#owl-post", label: "Owl Post" },
];

// The four house themes. `a` is the house colour, `b` its metal, used to paint the badge.
export const houses = [
  { id: "lion", name: "Lion", note: "Scarlet & gold · courage", a: "#8b1414", b: "#d9a62b" },
  { id: "serpent", name: "Serpent", note: "Emerald & silver · ambition", a: "#1b5e3a", b: "#b9c3cc" },
  { id: "raven", name: "Raven", note: "Sapphire & bronze · wisdom", a: "#1d2f6b", b: "#b9824a" },
  { id: "badger", name: "Badger", note: "Amber & ebony · loyalty", a: "#e8b23a", b: "#26201a" },
] as const;

// Writes the choice onto <html> (the CSS reads it) and remembers it for next visit.
function applyChoice(attr: "theme" | "house", value: string) {
  document.documentElement.dataset[attr] = value;
  try {
    localStorage.setItem(`pg-${attr}`, value);
  } catch {}
}

function HouseBadge({ h, size = 34 }: { h: (typeof houses)[number]; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 36" aria-hidden className="shrink-0">
      <defs>
        <clipPath id={`shield-${h.id}`}>
          <path d="M16 1 L30 6 V17 C30 26 23 32 16 35 C9 32 2 26 2 17 V6 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#shield-${h.id})`}>
        <rect width="32" height="36" fill={h.a} />
        <path d="M0 0 L32 36 L32 0 Z" fill={h.b} opacity=".9" />
      </g>
      <path d="M16 1 L30 6 V17 C30 26 23 32 16 35 C9 32 2 26 2 17 V6 Z" fill="none" stroke="#2a1c0f" strokeWidth="1.6" />
      <path d="M16 11 l1.6 3.6 3.9.4-2.9 2.6.9 3.8L16 19.5l-3.5 1.9.9-3.8-2.9-2.6 3.9-.4z" fill="#fff8e1" stroke="#2a1c0f" strokeWidth=".6" />
    </svg>
  );
}

function HousePicker({ house, onPick }: { house: string; onPick: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Choose a house theme"
        title="Choose your house"
        className="icon-btn"
        style={{ background: "var(--primary)", color: "var(--on-primary)", borderColor: "transparent" }}
      >
        <WandSparkles size={18} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="House themes"
          className="fixed left-4 right-4 top-[76px] p-3 z-50 sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-3 sm:w-[280px]"
          style={{ background: "var(--panel)", border: "1px solid var(--line-strong)", borderRadius: 14, boxShadow: "var(--shadow)", animation: "popIn .18s ease-out" }}
        >
          <p className="caps text-[0.7rem] metal px-1 pb-2">Choose your house</p>
          <div className="flex flex-col gap-2">
            {houses.map((h) => {
              const on = house === h.id;
              return (
                <button
                  key={h.id}
                  role="menuitemradio"
                  aria-checked={on}
                  onClick={() => {
                    onPick(h.id);
                    setOpen(false);
                  }}
                  className="house-opt flex items-center gap-3 text-left p-2 cursor-pointer"
                  style={{
                    border: "1px solid var(--line)",
                    borderRadius: 10,
                    background: on ? "var(--panel-2)" : "var(--panel)",
                    boxShadow: on ? "inset 0 0 0 1.5px var(--metal)" : "none",
                    color: "var(--ink)",
                  }}
                >
                  <HouseBadge h={h} />
                  <span className="flex-1 leading-tight">
                    <span className="caps block text-[0.85rem]">{h.name}</span>
                    <span className="block text-[0.85rem] faint italic">{h.note}</span>
                  </span>
                  {on && <Check size={18} className="metal" aria-hidden />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Masthead() {
  const [theme, setTheme] = useState("day");
  const [house, setHouse] = useState("lion");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Sync the buttons with whatever the pre-paint script in layout.tsx chose.
    const root = document.documentElement;
    const t = setTimeout(() => {
      setTheme(root.dataset.theme || "day");
      setHouse(root.dataset.house || "lion");
    });
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "day" ? "night" : "day";
    applyChoice("theme", next);
    setTheme(next);
  };
  const pickHouse = (id: string) => {
    applyChoice("house", id);
    setHouse(id);
  };

  return (
    <header
      className="sticky top-0 z-40 transition-[background-color,box-shadow] duration-300"
      style={{
        background: scrolled ? "color-mix(in srgb, var(--bg) 88%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--line)" : "transparent"}`,
      }}
    >
      <div className="wrap flex items-center justify-between gap-4 h-[68px]">
        <a href="#top" className="no-underline flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
          <Crest size={42} />
          <span className="caps text-[0.82rem] hidden sm:block">{profile.name}</span>
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Sections">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="caps text-[0.74rem] no-underline muted hover:text-[var(--primary)] transition-colors">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <HousePicker house={house} onPick={pickHouse} />
          <button
            onClick={toggleTheme}
            className="icon-btn"
            aria-label={theme === "day" ? "Switch to candlelit night" : "Switch to parchment day"}
            title={theme === "day" ? "Candlelit night" : "Parchment day"}
          >
            {theme === "day" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-metal hidden sm:inline-flex !py-2 !px-4 !text-[0.72rem]">
            Résumé
          </a>
          <button className="icon-btn lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden" style={{ borderTop: "1px solid var(--line)", background: "var(--panel)", animation: "popIn .2s ease-out" }}>
          <nav className="wrap py-5 flex flex-col gap-4" aria-label="Sections">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="caps text-[0.95rem] no-underline">
                {n.label}
              </a>
            ))}
            <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-metal self-start !py-2 !px-4 !text-[0.72rem] sm:hidden">
              Résumé
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
