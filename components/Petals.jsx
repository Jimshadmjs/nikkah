'use client';

import { useEffect, useState } from 'react';

// Slow falling petals. Positions are chosen after mount so server and client markup match.
export default function Petals({ count = 12 }) {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setPetals(
      Array.from({ length: count }, () => {
        const size = 8 + Math.random() * 8;
        return {
          left: `${Math.random() * 100}%`,
          width: size,
          height: size * 1.3,
          duration: 14 + Math.random() * 12,
          delay: -Math.random() * 24,
        };
      })
    );
  }, [count]);

  return (
    <>
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </>
  );
}
