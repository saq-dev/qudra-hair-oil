// Bottle, patta aur gradients aik dafa define hote hain, phir <use> se baar baar
// istemal hote hain. Is se HTML bohat chhota rehta hai (optimization).
export default function ArtSprite() {
  const ribs = [78, 86, 94, 102, 110, 118, 126];
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="q-glass" x1="0" x2="1">
          <stop offset="0" stopColor="#5e2d0d" />
          <stop offset=".3" stopColor="#b4651a" />
          <stop offset=".58" stopColor="#e9a640" />
          <stop offset=".82" stopColor="#b86a1c" />
          <stop offset="1" stopColor="#6a340f" />
        </linearGradient>
        <linearGradient id="q-cap" x1="0" x2="1">
          <stop offset="0" stopColor="#7d5c17" />
          <stop offset=".45" stopColor="#f3d681" />
          <stop offset="1" stopColor="#7d5c17" />
        </linearGradient>
        <radialGradient id="q-amla" cx=".35" cy=".35" r=".75">
          <stop offset="0" stopColor="#e4f2a6" />
          <stop offset=".6" stopColor="#a9c95a" />
          <stop offset="1" stopColor="#6f9433" />
        </radialGradient>

        <symbol id="q-bottle" viewBox="0 0 200 360">
          <ellipse cx="100" cy="352" rx="80" ry="8" fill="#000" opacity=".2" />
          <rect x="66" y="8" width="68" height="56" rx="8" fill="url(#q-cap)" />
          {ribs.map((x) => (
            <line key={x} x1={x} x2={x} y1="14" y2="58" stroke="#5b4210" strokeOpacity=".25" strokeWidth="2" />
          ))}
          <rect x="66" y="56" width="68" height="8" fill="#6a4f14" opacity=".45" />
          <rect x="78" y="62" width="44" height="22" fill="#4a230a" />
          <path d="M80 82C80 106 28 106 28 148V328Q28 350 50 350H150Q172 350 172 328V148C172 106 120 106 120 82Z" fill="url(#q-glass)" />
          <path d="M42 152C42 130 58 120 72 114V122C61 130 53 138 53 154V322Q53 336 46 337Q42 335 42 326Z" fill="#fff" opacity=".3" />
          <path d="M150 140C158 150 160 160 160 172V200" stroke="#fff" strokeOpacity=".25" strokeWidth="4" strokeLinecap="round" fill="none" />
          <rect x="40" y="168" width="120" height="148" rx="9" fill="#fbf8ef" />
          <rect x="46" y="174" width="108" height="136" rx="6" fill="none" stroke="#14402b" strokeWidth="1.3" />
          <g transform="translate(100 214)">
            <path d="M0-26C-12-16-12 0 0 6C12 0 12-16 0-26Z" fill="#3f7a35" />
            <path d="M0-22V4" stroke="#e9f3df" strokeWidth="1.2" />
            <path d="M-2 4C-18 2-24-8-24-14C-14-14-4-8-2 4Z" fill="#5f9a4a" />
            <path d="M2 4C18 2 24-8 24-14C14-14 4-8 2 4Z" fill="#5f9a4a" />
          </g>
          <text x="100" y="246" textAnchor="middle" fontSize="23" fill="#14402b" letterSpacing="3" style={{ fontFamily: "var(--font-head), Georgia, serif" }}>
            QUDRA
          </text>
          <text x="100" y="263" textAnchor="middle" fontSize="8.6" fill="#14402b" letterSpacing="0.8" style={{ fontFamily: "var(--font-body), sans-serif", fontWeight: 700 }}>
            HERBAL HAIR OIL
          </text>
          <line x1="66" x2="134" y1="274" y2="274" stroke="#c9962f" strokeWidth="1.2" />
        </symbol>

        <symbol id="q-leaf" viewBox="0 -30 84 60" overflow="visible">
          <path d="M0 0C18-24 54-28 84 0C54 28 18 24 0 0Z" fill="currentColor" />
          <path d="M2 0H80M24 0l12-8M24 0l12 8M44 0l12-9M44 0l12 9" stroke="#000" strokeOpacity=".22" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </symbol>
      </defs>
    </svg>
  );
}
