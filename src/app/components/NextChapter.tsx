import { Sparkles, Megaphone, TrendingUp, Users } from "lucide-react";
import { nextChapter } from "../data";
import SectionHead from "./SectionHead";

const icons = [Megaphone, TrendingUp, Users];

export default function NextChapter() {
  return (
    <section id="next-chapter" className="section">
      <div className="wrap">
        <SectionHead num="II" title="The Next Chapter" kicker="Where I'm headed" />

        <div className="panel p-7 sm:p-11 reveal overflow-hidden">
          <Sparkles className="absolute top-6 right-6 metal opacity-60" size={28} aria-hidden />
          <p className="caps text-[0.72rem] metal">Career goal</p>
          <h3 className="display text-[1.7rem] sm:text-[2.4rem] primary mt-2 max-w-[22ch]">{nextChapter.title}</h3>
          <p className="text-[1.2rem] muted mt-5 max-w-[64ch] leading-relaxed">{nextChapter.body}</p>

          <div className="grid sm:grid-cols-3 gap-5 mt-9">
            {nextChapter.pillars.map((p, k) => {
              const Icon = icons[k];
              return (
                <div
                  key={p.name}
                  className="reveal p-5 rounded-xl"
                  style={{ background: "var(--panel-2)", border: "1px solid var(--line)", transitionDelay: `${k * 110}ms` }}
                >
                  <span className="w-10 h-10 rounded-full grid place-items-center" style={{ background: "var(--primary)", color: "var(--on-primary)" }}>
                    <Icon size={18} aria-hidden />
                  </span>
                  <h4 className="caps text-[0.82rem] mt-4">{p.name}</h4>
                  <p className="text-[1rem] faint mt-1.5 leading-snug">{p.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
