'use client';

import { useEffect, useState } from 'react';
import { wedding } from '../lib/wedding';

const pad = (n) => String(n).padStart(2, '0');

export default function Countdown() {
  const [left, setLeft] = useState(null); // null until mounted, so server and client markup match

  useEffect(() => {
    const target = new Date(wedding.dateISO).getTime();
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const s = left === null ? 0 : Math.floor(left / 1000);
  const done = left !== null && left <= 0;
  const tiles = [
    ['Days', Math.floor(s / 86400)],
    ['Hrs', Math.floor((s % 86400) / 3600)],
    ['Min', Math.floor((s % 3600) / 60)],
    ['Sec', s % 60],
  ];

  return (
    <section className="glass" aria-label="Countdown to the Nikkah">
      <p className="label gold">{done ? 'The Nikkah day has arrived' : 'Counting down to the Nikkah'}</p>
      <div className="count" role="timer" aria-live="off">
        {tiles.map(([name, value]) => (
          <div className="tile" key={name}>
            <b>{pad(value)}</b>
            <span>{name}</span>
          </div>
        ))}
      </div>
      <p className="label">
        {wedding.dayLabel} · {wedding.dateLabel} · {wedding.timeLabel}
      </p>
    </section>
  );
}
