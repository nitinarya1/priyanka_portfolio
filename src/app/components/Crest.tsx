import { profile } from "../data";

/** Personal monogram crest: a shield in the current house colours with "PG" in gold. */
export default function Crest({ size = 42, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size * 1.12} viewBox="0 0 64 72" role="img" aria-label={`${profile.initials} monogram`} className={className}>
      <path
        d="M32 2 L60 11 V33 C60 51 47 63 32 70 C17 63 4 51 4 33 V11 Z"
        fill="var(--primary)"
        stroke="var(--metal)"
        strokeWidth="3"
        style={{ transition: "fill .5s ease" }}
      />
      <path d="M32 9 L53 16 V33 C53 47 43 57 32 62 C21 57 11 47 11 33 V16 Z" fill="none" stroke="var(--metal)" strokeWidth="1" opacity=".7" />
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fontSize="22"
        fontWeight="700"
        fill="var(--crest-text, var(--metal-light))"
        style={{ fontFamily: "var(--font-display), serif" }}
      >
        {profile.initials}
      </text>
      <path d="M24 52 h16" stroke="var(--metal)" strokeWidth="1.2" />
    </svg>
  );
}
