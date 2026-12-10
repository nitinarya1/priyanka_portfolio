/** A post owl in flight, carrying a sealed letter. Wings flap via CSS (.owl in globals.css). */
export default function Owl() {
  return (
    <div className="owl-enter">
      <div className="owl-fly">
        <svg className="owl" viewBox="0 0 160 150" role="img" aria-label="An owl carrying a sealed letter">
          {/* wings */}
          <g className="wing-l">
            <path d="M58 58 C38 40 16 36 4 44 C14 48 20 54 24 60 C14 60 8 66 6 72 C18 70 30 72 40 78 C34 80 30 86 30 92 C42 86 52 82 60 80 Z" fill="#8a6a45" stroke="#4a3520" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M54 62 C40 54 26 50 14 50 M50 70 C38 66 26 66 16 68 M52 78 C44 78 38 82 34 86" stroke="#4a3520" strokeWidth="1" fill="none" opacity=".6" />
          </g>
          <g className="wing-r">
            <path d="M102 58 C122 40 144 36 156 44 C146 48 140 54 136 60 C146 60 152 66 154 72 C142 70 130 72 120 78 C126 80 130 86 130 92 C118 86 108 82 100 80 Z" fill="#8a6a45" stroke="#4a3520" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M106 62 C120 54 134 50 146 50 M110 70 C122 66 134 66 144 68 M108 78 C116 78 122 82 126 86" stroke="#4a3520" strokeWidth="1" fill="none" opacity=".6" />
          </g>
          {/* body */}
          <ellipse cx="80" cy="78" rx="26" ry="32" fill="#a8845a" stroke="#4a3520" strokeWidth="1.5" />
          <ellipse cx="80" cy="86" rx="16" ry="20" fill="#e8d6b4" />
          <path d="M72 80 l3 3 3-3 M82 80 l3 3 3-3 M76 90 l3 3 3-3 M86 90 l3 3 3-3 M72 98 l3 3 3-3 M82 98 l3 3 3-3" stroke="#8a6a45" strokeWidth="1.2" fill="none" />
          {/* head with ear tufts */}
          <path d="M58 46 C56 34 60 26 64 22 C66 28 68 32 72 34 C76 32 84 32 88 34 C92 32 94 28 96 22 C100 26 104 34 102 46 C100 60 60 60 58 46 Z" fill="#a8845a" stroke="#4a3520" strokeWidth="1.5" strokeLinejoin="round" />
          {/* facial disc + eyes */}
          <path d="M80 37 C72 34 63 38 63 46 C63 53 71 56 80 52 C89 56 97 53 97 46 C97 38 88 34 80 37 Z" fill="#f2e6cc" />
          <circle cx="72" cy="45" r="6.2" fill="#f6c443" stroke="#4a3520" strokeWidth="1.2" />
          <circle cx="88" cy="45" r="6.2" fill="#f6c443" stroke="#4a3520" strokeWidth="1.2" />
          <circle cx="72.6" cy="45.4" r="3" fill="#1a1208" />
          <circle cx="88.6" cy="45.4" r="3" fill="#1a1208" />
          <circle cx="73.6" cy="44.2" r="1" fill="#fff" />
          <circle cx="89.6" cy="44.2" r="1" fill="#fff" />
          <path d="M80 48 l-3 4 3 4 3-4 z" fill="#d79a2b" stroke="#4a3520" strokeWidth=".8" />
          {/* letter held in talons */}
          <g transform="rotate(-6 80 122)">
            <rect x="58" y="108" width="44" height="28" rx="2" fill="#f6ecd2" stroke="#6b4f2c" strokeWidth="1.2" />
            <path d="M58 109 L80 124 L102 109" fill="none" stroke="#6b4f2c" strokeWidth="1.2" />
            <circle cx="80" cy="124" r="5.5" fill="var(--primary)" stroke="rgba(0,0,0,.35)" strokeWidth="1" />
          </g>
          <path d="M72 106 v6 M76 106 v6 M84 106 v6 M88 106 v6" stroke="#4a3520" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
