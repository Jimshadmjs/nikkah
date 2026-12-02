'use client';

import { useEffect, useRef, useState } from 'react';
import { MusicIcon } from './Icons';

// A soft, generated pad. It stays off until the guest taps the button.
const CHORDS = [
  [146.83, 220.0, 277.18],
  [123.47, 185.0, 293.66],
  [98.0, 146.83, 246.94],
  [110.0, 164.81, 277.18],
];
const BELLS = [587.33, 659.25, 739.99, 880.0, 987.77];

export default function MusicButton() {
  const [playing, setPlaying] = useState(false);
  const audio = useRef({ ctx: null, master: null, filter: null, timer: null, step: 0 });

  useEffect(() => {
    const a = audio.current;
    return () => {
      clearInterval(a.timer);
      if (a.ctx) a.ctx.close();
    };
  }, []);

  function build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    const a = audio.current;
    a.ctx = new AC();
    a.master = a.ctx.createGain();
    a.master.gain.value = 0;
    a.filter = a.ctx.createBiquadFilter();
    a.filter.type = 'lowpass';
    a.filter.frequency.value = 1500;
    const delay = a.ctx.createDelay(1);
    delay.delayTime.value = 0.45;
    const feedback = a.ctx.createGain();
    feedback.gain.value = 0.38;
    a.filter.connect(a.master);
    a.filter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(a.master);
    a.master.connect(a.ctx.destination);
    return true;
  }

  function voice(freq, type, peak, attack, length, when) {
    const { ctx, filter } = audio.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, when);
    gain.gain.linearRampToValueAtTime(peak, when + attack);
    gain.gain.linearRampToValueAtTime(0, when + length);
    osc.connect(gain);
    gain.connect(filter);
    osc.start(when);
    osc.stop(when + length + 0.1);
  }

  function playChord() {
    const a = audio.current;
    const t = a.ctx.currentTime;
    CHORDS[a.step % CHORDS.length].forEach((f, k) => voice(f, k ? 'sine' : 'triangle', 0.09, 1.6, 5.4, t));
    voice(BELLS[Math.floor(Math.random() * BELLS.length)], 'sine', 0.04, 0.03, 3, t + 1.2);
    voice(BELLS[Math.floor(Math.random() * BELLS.length)], 'sine', 0.03, 0.03, 3, t + 2.6);
    a.step += 1;
  }

  function toggle() {
    try {
      const a = audio.current;
      if (!a.ctx && !build()) return;
      if (!playing) {
        if (a.ctx.state === 'suspended') a.ctx.resume();
        a.master.gain.cancelScheduledValues(a.ctx.currentTime);
        a.master.gain.linearRampToValueAtTime(0.9, a.ctx.currentTime + 1.5);
        playChord();
        a.timer = setInterval(playChord, 4000);
        setPlaying(true);
      } else {
        a.master.gain.cancelScheduledValues(a.ctx.currentTime);
        a.master.gain.linearRampToValueAtTime(0, a.ctx.currentTime + 0.7);
        clearInterval(a.timer);
        setPlaying(false);
      }
    } catch (e) {
      /* audio not available: leave the button idle */
    }
  }

  return (
    <button
      className="music"
      type="button"
      aria-pressed={playing}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      onClick={toggle}
    >
      <MusicIcon />
      <span className="off" />
    </button>
  );
}
