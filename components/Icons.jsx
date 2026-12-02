// Small inline SVG pieces reused across the page.

export function Flower5({ size = 60, className = '' }) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden="true" fill="currentColor">
      <ellipse cx="30" cy="16" rx="9" ry="13" />
      <ellipse cx="30" cy="16" rx="9" ry="13" transform="rotate(72 30 30)" />
      <ellipse cx="30" cy="16" rx="9" ry="13" transform="rotate(144 30 30)" />
      <ellipse cx="30" cy="16" rx="9" ry="13" transform="rotate(216 30 30)" />
      <ellipse cx="30" cy="16" rx="9" ry="13" transform="rotate(288 30 30)" />
      <path d="M30 44 C26 50 27 55 30 58 C33 55 34 50 30 44Z" />
    </svg>
  );
}

// Fleur ornament, drawn on a 60 x 50 grid. Place it inside an <svg> with a transform.
export function FleurPaths() {
  return (
    <>
      <path d="M30 3 C23 13 23 22 30 31 C37 22 37 13 30 3Z" />
      <path d="M28 33 C17 33 8 27 9 15 C13 21 20 21 25 28 C26 30 27 31 28 33Z" />
      <path d="M32 33 C43 33 52 27 51 15 C47 21 40 21 35 28 C34 30 33 31 32 33Z" />
      <path d="M22 40 C26 36 34 36 38 40 C34 38 26 38 22 40Z" />
      <circle cx="30" cy="44" r="2" />
    </>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M8 3v4M16 3v4M3.5 10h17M12 13v5M9.5 15.5h5" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24s8.24 3.7 8.24 8.24-3.7 8.24-8.24 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.88 2.4 1 2.56c.12.17 1.73 2.64 4.19 3.7.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29z" />
    </svg>
  );
}

export function MusicIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </svg>
  );
}
