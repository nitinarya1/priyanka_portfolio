export default function SectionHead({ num, title, kicker }: { num: string; title: string; kicker?: string }) {
  return (
    <div className="reveal mb-10 text-center">
      <span className="ribbon">Chapter {num}</span>
      <h2 className="display mt-3" style={{ fontSize: "clamp(2.2rem, 6vw, 3.6rem)" }}>
        <span className="gilded gilded-ink">{title}</span>
      </h2>
      {kicker && <p className="quill muted text-[1.15rem] mt-2">{kicker}</p>}
      {/* flourish */}
      <svg width="180" height="16" viewBox="0 0 180 16" className="mx-auto mt-3" aria-hidden>
        <path d="M2 8 H70 M110 8 H178" stroke="var(--metal)" strokeWidth="1" />
        <path d="M90 2 L96 8 L90 14 L84 8 Z" fill="var(--metal)" />
        <circle cx="76" cy="8" r="2" fill="var(--metal)" />
        <circle cx="104" cy="8" r="2" fill="var(--metal)" />
      </svg>
    </div>
  );
}
