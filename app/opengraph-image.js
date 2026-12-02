import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Nikkah invitation: Hashif & Fathima Shahana, 3 December 2026';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Preview card shown when the link is shared on WhatsApp, Instagram, etc.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#EEDFC6',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: 1100,
            height: 530,
            border: '3px solid #C8A15A',
            background: '#F8EFDD',
            color: '#4B3828',
          }}
        >
          <div style={{ display: 'flex', fontSize: 26, letterSpacing: 10, color: '#8F6820' }}>
            NIKKAH INVITATION
          </div>
          <div style={{ display: 'flex', fontSize: 84, marginTop: 34, fontStyle: 'italic' }}>
            Hashif CP
          </div>
          <div style={{ display: 'flex', fontSize: 48, margin: '6px 0', color: '#C8A15A' }}>&</div>
          <div style={{ display: 'flex', fontSize: 84, fontStyle: 'italic' }}>Fathima Shahana P P</div>
          <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, marginTop: 40, color: '#55402F' }}>
            THURSDAY · 3 DECEMBER 2026 · 11:00 AM
          </div>
          <div style={{ display: 'flex', fontSize: 24, letterSpacing: 4, marginTop: 14, color: '#77604C' }}>
            KR AUDITORIUM, BP ANGADI
          </div>
        </div>
      </div>
    ),
    size
  );
}
