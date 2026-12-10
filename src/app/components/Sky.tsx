import type { CSSProperties } from "react";

// Fixed background layer. Stars and floating candles show at night, drifting gold dust by day
// (globals.css decides which). Positions come from a seeded generator so server and client agree.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const r = rng(42);
const stars = Array.from({ length: 70 }, () => ({
  left: r() * 100,
  top: r() * 100,
  d: 2.5 + r() * 4,
  delay: r() * 5,
  big: r() > 0.85,
}));
// Candles keep to the outer edges so they float beside the content, not over it.
const candles = Array.from({ length: 10 }, (_, i) => ({
  left: i % 2 === 0 ? 0.8 + r() * 3 : 95 + r() * 3,
  top: 8 + r() * 80,
  d: 6 + r() * 4,
  delay: r() * 4,
  scale: 0.7 + r() * 0.5,
}));
const motes = Array.from({ length: 26 }, () => ({
  left: r() * 100,
  d: 14 + r() * 16,
  delay: -r() * 30,
  dx: (r() - 0.5) * 160,
  size: 2 + r() * 3,
}));

type Vars = CSSProperties & Record<`--${string}`, string>;

export default function Sky() {
  return (
    <div className="sky" aria-hidden>
      {stars.map((s, i) => (
        <span
          key={`s${i}`}
          className="star"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.big ? 3 : 2, height: s.big ? 3 : 2, "--d": `${s.d}s`, "--delay": `${s.delay}s` } as Vars}
        />
      ))}
      {candles.map((c, i) => (
        <span
          key={`c${i}`}
          className="candle"
          style={{ left: `${c.left}%`, top: `${c.top}%`, scale: `${c.scale}`, "--d": `${c.d}s`, "--delay": `${c.delay}s` } as Vars}
        />
      ))}
      {motes.map((m, i) => (
        <span
          key={`m${i}`}
          className="mote"
          style={{ left: `${m.left}%`, bottom: "-10px", width: m.size, height: m.size, "--d": `${m.d}s`, "--delay": `${m.delay}s`, "--dx": `${m.dx}px` } as Vars}
        />
      ))}
    </div>
  );
}
