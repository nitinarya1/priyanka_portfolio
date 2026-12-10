"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { experience } from "../data";
import SectionHead from "./SectionHead";

export default function Experience() {
  const [active, setActive] = useState(experience[0].id);
  const r = experience.find((x) => x.id === active)!;

  return (
    <section id="chronicles" className="section">
      <div className="wrap">
        <SectionHead num="I" title="The Chronicles" kicker="Where the work has taken me so far" />

        <div className="grid md:grid-cols-[260px_1fr] gap-6 reveal">
          <div role="tablist" aria-label="Roles" aria-orientation="vertical" className="grid grid-cols-2 md:grid-cols-1 gap-3 self-start">
            {experience.map((x) => (
              <button
                key={x.id}
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={active === x.id}
                aria-controls={`panel-${x.id}`}
                onClick={() => setActive(x.id)}
                className="tab"
              >
                <span className="caps block text-[0.74rem]">{x.company}</span>
                <span className="block text-[0.9rem] italic opacity-80 leading-snug mt-0.5">{x.period}</span>
              </button>
            ))}
          </div>

          <div
            key={r.id}
            role="tabpanel"
            id={`panel-${r.id}`}
            aria-labelledby={`tab-${r.id}`}
            className="panel p-6 sm:p-9"
            style={{ animation: "popIn .45s cubic-bezier(.2,.8,.2,1)" }}
          >
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div>
                <p className="caps text-[0.7rem] metal">{r.companyNote}</p>
                <h3 className="display text-[1.9rem] sm:text-[2.3rem] primary mt-1">{r.company}</h3>
                <p className="caps text-[0.78rem] mt-2">
                  {r.role} <span className="faint">· {r.period}</span>
                </p>
                <p className="text-[0.95rem] faint flex items-center gap-1.5 mt-1">
                  <MapPin size={14} aria-hidden /> {r.location}
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="seal w-[96px] h-[96px] rotate-[-6deg]">
                  <span className="display text-[1.45rem] relative">{r.metric.value}</span>
                </div>
                <span className="caps text-[0.6rem] mt-2 max-w-[110px] faint">{r.metric.label}</span>
              </div>
            </div>

            <p className="quill muted text-[1.15rem] mt-5 max-w-[60ch]">{r.summary}</p>

            <ul className="space-y-3 mt-6">
              {r.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="gem mt-[0.6em]" aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mt-7">
              {r.tags.map((s) => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
