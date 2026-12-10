import { skills } from "../data";
import SectionHead from "./SectionHead";

export default function Skills() {
  return (
    <section id="spellbook" className="section">
      <div className="wrap">
        <SectionHead num="IV" title="The Spellbook" kicker="Skills, tools and strengths" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((g, k) => (
            <div key={g.group} className="panel panel-hover p-6 reveal" style={{ transitionDelay: `${(k % 3) * 90}ms` }}>
              <div className="flex items-baseline gap-3">
                <span className="display text-[1.6rem] metal leading-none">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="caps text-[0.82rem] primary">{g.group}</h3>
              </div>
              <ul className="mt-4 space-y-1.5">
                {g.items.map((s) => (
                  <li key={s} className="flex items-center gap-2.5">
                    <span className="gem !w-[0.4em] !h-[0.4em]" aria-hidden />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
