'use client';

import { useEffect, useState } from 'react';
import { wedding, mapsUrl, calendarUrl, whatsappUrl } from '../lib/wedding';
import Reveal, { ArmedContext } from '../components/Reveal';
import Petals from '../components/Petals';
import Envelope from '../components/Envelope';
import Countdown from '../components/Countdown';
import MusicButton from '../components/MusicButton';
import { Flower5, PinIcon, CalendarIcon, WhatsAppIcon } from '../components/Icons';

export default function Page() {
  const [armed, setArmed] = useState(false);
  const [waHref, setWaHref] = useState('https://wa.me/');

  // Keep the page from scrolling while the envelope is closed.
  useEffect(() => {
    document.documentElement.classList.toggle('locked', !armed);
  }, [armed]);

  useEffect(() => {
    setWaHref(whatsappUrl(window.location.href));
  }, []);

  return (
    <ArmedContext.Provider value={armed}>
      <div className="bgfill" aria-hidden="true" />
      <Petals />

      <main className="stage">
        {/* Page 1: Bismillah and invitation */}
        <section className="page" aria-label="Invitation">
          <Reveal className="copy">
            <p className="arabic bismillah" lang="ar" dir="rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
            <p className="trans">In the Name of Allah, the Most Gracious, the Most Merciful</p>
            <div className="rule"><i /></div>
            <p className="label gold">Nikkah Invitation</p>
            <p className="message">
              With the blessings of Almighty Allah, we joyfully invite you and your family to witness the Nikkah,
              and to bless the couple with your presence and duas.
            </p>
          </Reveal>
        </section>

        {/* Page 2: verse and names */}
        <section className="page" aria-label="The couple">
          <Reveal className="copy">
            <p className="arabic verse" lang="ar" dir="rtl">
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
            </p>
            <p className="label verse-ref">Surah Ar-Rum · 30:21</p>
            <p className="trans verse-en">“And He placed between you affection and mercy.”</p>
            <div className="gold-line" />

            <div className="person">
              <h1 className="name">{wedding.groom.name}</h1>
              <p className="kin">
                {wedding.groom.lines[0]}
                <br />
                {wedding.groom.lines[1]}
              </p>
            </div>
            <div className="amp-row" aria-hidden="true">
              <span />
              <b>&amp;</b>
              <span />
            </div>
            <div className="person">
              <h2 className="name">{wedding.bride.name}</h2>
              <p className="kin">
                {wedding.bride.lines[0]}
                <br />
                {wedding.bride.lines[1]}
              </p>
            </div>

            <div className="gold-line" />
            <p className="date-line">
              {wedding.dayLabel} · {wedding.dateLabel}
            </p>
          </Reveal>
        </section>

        {/* Page 3: day and venue */}
        <section className="page" aria-label="Nikkah day and venue">
          <Reveal className="copy">
            <p className="label gold day-label">Nikkah Day</p>
            <p className="day-date">
              {wedding.dayLabel}, {wedding.dateLabel}
            </p>
            <p className="day-time">Nikkah at {wedding.timeLabel}</p>
            <div className="rule"><i /></div>
            <p className="venue">{wedding.venue}</p>
            <p className="label">{wedding.place}</p>

            <div className="actions">
              <a className="btn solid" href={mapsUrl()} target="_blank" rel="noopener noreferrer">
                <PinIcon />
                Get Directions
              </a>
              <a className="btn ghost" href={calendarUrl()} target="_blank" rel="noopener noreferrer">
                <CalendarIcon />
                Add to Calendar
              </a>
            </div>
          </Reveal>
        </section>

        {/* Page 4: countdown, dua and closing, on the same background with soft cards */}
        <section className="page page-glass" aria-label="Countdown, dua and closing">
          <Reveal className="glass-stack">
            <Countdown />

            <section className="glass" aria-label="Dua for the couple">
              <p className="label gold">A Dua for the Couple</p>
              <p className="arabic dua-ar" lang="ar" dir="rtl">
                بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا
                <br />
                وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
              </p>
              <p className="dua-en">
                “May Allah bless you both, shower His blessings upon you, and unite you both in goodness.”
              </p>
              <p className="insha">In Sha Allah</p>
            </section>

            <div className="closing">
              <Flower5 size={30} className="closing-flower" />
              <p className="names">{wedding.coupleNames}</p>
              <p className="message">
                Your presence and your duas will make our joy complete. We look forward to welcoming you.
              </p>
              <div className="actions">
                <a className="btn solid" href={waHref} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Share on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <MusicButton />
      <Envelope onOpened={() => setArmed(true)} />
    </ArmedContext.Provider>
  );
}
