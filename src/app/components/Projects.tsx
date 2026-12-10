import { projects } from "../data";
import SectionHead from "./SectionHead";

export default function Projects() {
  return (
    <section id="enchantments" className="section">
      <div className="wrap">
        <SectionHead num="III" title="Enchantments & Research" kicker="Projects, a published paper and leadership" />

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, k) => (
            <article
              key={p.title}
              className="panel panel-hover p-6 sm:p-7 flex flex-col reveal"
              style={{ transitionDelay: `${k * 110}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <p className="caps text-[0.66rem] metal leading-relaxed">{p.kind}</p>
                <span className="seal w-[62px] h-[62px] shrink-0 rotate-[8deg]">
                  <span className="display text-[0.85rem] relative">{p.seal}</span>
                </span>
              </div>
              <h3 className="display text-[1.3rem] leading-snug mt-3">{p.title}</h3>
              <ul className="space-y-2.5 mt-4 flex-1">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 muted">
                    <span className="gem mt-[0.6em]" aria-hidden />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-6">
                {p.tags.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
