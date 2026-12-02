// Gold ornaments used on the arch cards. All drawn in code, no image files needed.

// Filigree ornament for the top of each arch, drawn on a 100 x 84 grid.
export function OrnamentPaths() {
  return (
    <>
      <path d="M50 3 C40 17 38 32 50 47 C62 32 60 17 50 3Z" />
      <path d="M46 50 C30 55 12 47 9 27 C19 34 30 32 38 40 C42 44 44 47 46 50Z" />
      <path d="M54 50 C70 55 88 47 91 27 C81 34 70 32 62 40 C58 44 56 47 54 50Z" />
      <path d="M38 46 C30 66 12 70 4 60 C12 62 22 58 28 50" fill="none" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M62 46 C70 66 88 70 96 60 C88 62 78 58 72 50" fill="none" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 66 C36 62 45 64 50 74 C55 64 64 62 76 66 C65 68 57 72 50 82 C43 72 35 68 24 66Z" />
      <circle cx="50" cy="56" r="2.4" />
      <circle cx="16" cy="40" r="1.8" />
      <circle cx="84" cy="40" r="1.8" />
    </>
  );
}

// Thin line with a small diamond in the middle and arrow tips at both ends.
export function ArrowRule() {
  return (
    <svg className="arrow-rule" viewBox="0 0 250 14" aria-hidden="true">
      <g stroke="#C8A15A" strokeWidth="1" fill="none">
        <path d="M14 7H108M142 7H236" />
      </g>
      <g fill="#C8A15A">
        <path d="M2 7 L12 3.5 V10.5Z" />
        <path d="M248 7 L238 3.5 V10.5Z" />
        <path d="M125 1 L131 7 L125 13 L119 7Z" />
        <circle cx="112" cy="7" r="1.6" />
        <circle cx="138" cy="7" r="1.6" />
      </g>
    </svg>
  );
}

// Eight-pointed star with the couple's initials. Sits at the foot of each arch.
export function Medallion({ a, b }) {
  return (
    <svg className="medallion" viewBox="0 0 130 130" aria-hidden="true">
      <g fill="none" stroke="#C8A15A" strokeWidth="1.1">
        <rect x="27" y="27" width="76" height="76" />
        <rect x="27" y="27" width="76" height="76" transform="rotate(45 65 65)" />
        <circle cx="65" cy="65" r="30" />
        <circle cx="65" cy="65" r="34" strokeOpacity=".5" />
      </g>
      <text x="65" y="74" textAnchor="middle" fontSize="26" fontStyle="italic" fill="#5B4435" style={{ fontFamily: 'var(--font-display)' }}>
        {a} &amp; {b}
      </text>
    </svg>
  );
}
