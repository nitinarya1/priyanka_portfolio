"use client";
import { useState } from "react";
import { Copy, Check, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "../data";
import SectionHead from "./SectionHead";
import Crest from "./Crest";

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
          <Crest size={64} className="mx-auto" />
          <h3 className="display mt-6" style={{ fontSize: "clamp(1.9rem, 6vw, 3.2rem)" }}>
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
        <div className="wrap flex flex-wrap justify-between gap-2 py-6 caps text-[0.66rem] faint">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
          <span>Written by candlelight, with a little magic.</span>
        </div>
      </footer>
    </section>
  );
}
