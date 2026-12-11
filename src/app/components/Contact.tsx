"use client";
import { useState } from "react";
import { Copy, Check, ArrowUpRight, Mail } from "lucide-react";
import { profile, credit } from "../data";
import SectionHead from "./SectionHead";
import Owl from "./Owl";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="owl-post" className="section pb-0">
      <div className="wrap">
        <SectionHead num="VI" title="Owl Post" kicker="Send word, and I'll write back" />

        <div className="panel relative overflow-hidden p-7 sm:p-12 text-center reveal">
          <Owl />
          <h3 className="display mt-4" style={{ fontSize: "clamp(1.9rem, 6vw, 3.2rem)" }}>
            <span className="gilded gilded-ink">Let&apos;s write the next chapter.</span>
          </h3>
          <p className="mt-4 max-w-[54ch] mx-auto muted text-[1.15rem]">
            Open to roles in marketing, brand and growth strategy, and to conversations about insurance, analytics and client retention.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-9">
            <a href={`mailto:${profile.email}`} className="btn btn-primary"><Mail size={15} /> Send an owl</a>
            <button onClick={copy} className="btn" aria-live="polite">
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span className={copied ? "" : "normal-case tracking-normal font-[500] text-[0.95rem]"} style={copied ? undefined : { fontFamily: "var(--font-body)" }}>
                {copied ? "Copied" : profile.email}
              </span>
            </button>
          </div>

          <ul className="flex flex-wrap justify-center gap-3 mt-6">
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn !py-2 !px-4 !text-[0.72rem]">
                LinkedIn <ArrowUpRight size={14} />
              </a>
            </li>
            <li>
              <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-metal !py-2 !px-4 !text-[0.72rem]">
                Résumé (PDF) <ArrowUpRight size={14} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <footer className="mt-20" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-x-6 gap-y-2 pt-7 caps text-[0.64rem] faint text-center">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
          <span>Written by candlelight, with a little magic.</span>
        </div>

        <div className="wrap flex justify-center pt-5 pb-8 caps text-[0.64rem]">
          {/* builder credit, fitted into one small badge */}
          <div className="credit">
            <span className="whitespace-nowrap">
              Crafted with <span aria-hidden>🪄</span> by <span className="metal">{credit.name}</span>
            </span>
            <span className="credit-rule" aria-hidden />
            <ul className="flex items-center gap-1">
              {credit.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    title={`${credit.name}'s ${l.label}`}
                    aria-label={`${credit.name}'s ${l.label}`}
                    className="credit-link"
                  >
                    <span aria-hidden className="text-[0.85rem] leading-none">{l.emoji}</span>
                    <span>{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </section>
  );
}
