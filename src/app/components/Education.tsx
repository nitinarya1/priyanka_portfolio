import { GraduationCap, Award } from "lucide-react";
import { education, certifications } from "../data";
import SectionHead from "./SectionHead";

export default function Education() {
  return (
    <section id="academy" className="section">
      <div className="wrap">
        <SectionHead num="V" title="The Academy" kicker="Degrees and certifications" />

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
          <div className="grid gap-5">
            {education.map((e, k) => (
              <div key={e.degree} className="panel panel-hover p-6 sm:p-7 flex gap-5 items-start reveal" style={{ transitionDelay: `${k * 110}ms` }}>
                <span className="w-12 h-12 rounded-full grid place-items-center shrink-0" style={{ background: "var(--primary)", color: "var(--on-primary)" }}>
                  <GraduationCap size={22} aria-hidden />
                </span>
                <div>
                  <h3 className="display text-[1.25rem] leading-snug">{e.degree}</h3>
                  <p className="muted mt-1">{e.school}</p>
                  <p className="caps text-[0.7rem] metal mt-2">{e.period}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="panel p-6 sm:p-7 reveal" style={{ transitionDelay: "200ms" }}>
            <p className="caps text-[0.72rem] metal flex items-center gap-2"><Award size={15} aria-hidden /> Certifications & honours</p>
            <ul className="mt-5 space-y-4">
              {certifications.map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="gem mt-[0.6em]" aria-hidden />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
