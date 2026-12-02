'use client';

import { useEffect, useRef, useState } from 'react';
import { Flower5, FleurPaths } from './Icons';
import { wedding } from '../lib/wedding';

// Opening screen. Tapping anywhere opens the flap, then the page fades in.
export default function Envelope({ onOpened }) {
  const [phase, setPhase] = useState('idle'); // idle -> open -> gone -> hidden
  const timers = useRef([]);
  const started = useRef(false);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function open() {
    // The seal, the button and the screen all call this; only the first tap counts.
    if (started.current) return;
    started.current = true;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wait = reduce ? 50 : 1050;
    setPhase('open');
    timers.current.push(
      setTimeout(() => {
        setPhase('gone');
        onOpened();
      }, wait),
      setTimeout(() => setPhase('hidden'), wait + 1100)
    );
  }

  if (phase === 'hidden') return null;

  const [first, second] = wedding.monogram;
  const dateText = wedding.dateLabel.toUpperCase();

  return (
    <div
      className={`env ${phase === 'open' || phase === 'gone' ? 'open' : ''} ${phase === 'gone' ? 'gone' : ''}`}
      role="dialog"
      aria-label="Nikkah invitation. Tap to open."
      onClick={open}
    >
      <div className="env-inner">
        <div className="env-frame" />
        <div className="flap-wrap">
          <div className="flap" />
        </div>
        <svg className="env-orn" viewBox="0 0 60 50" fill="currentColor" aria-hidden="true">
          <FleurPaths />
        </svg>
        <p className="env-kicker">Nikkah Invitation</p>
        <button className="seal" type="button" aria-label="Open invitation" onClick={open}>
          <Flower5 size={52} />
        </button>
        <div className="env-mono" aria-label={`${first} and ${second}`}>
          <b>{first}</b>
          <span />
          <b>{second}</b>
        </div>
        <div className="env-line" />
        <p className="env-date">{dateText}</p>
        <button className="tap" type="button" onClick={open}>
          Tap to open
        </button>
        <svg className="env-chev" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 2l10 8 10-8" />
        </svg>
      </div>
    </div>
  );
}
