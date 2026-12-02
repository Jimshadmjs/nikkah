// All wedding details live here. Edit this file to change anything on the page.

export const wedding = {
  groom: {
    name: 'Hashif CP',
    lines: ['S/O Nazar CP', 'Chekidappurath'],
  },
  bride: {
    name: 'Fathima Shahana P P',
    lines: ['D/O Abdul Kader P P', 'Sumayya Kundani (H)'],
  },

  // Letters shown on the envelope
  monogram: ['H', 'F'],
  coupleNames: 'Hashif & Fathima Shahana',

  // Countdown target (Thursday, 3 December 2026, 11:00 AM India time)
  dateISO: '2026-12-03T11:00:00+05:30',
  dayLabel: 'Thursday',
  dateLabel: '3 December 2026',
  timeLabel: '11:00 AM',

  venue: 'KR Auditorium',
  place: 'BP Angadi',

  // Google Calendar entry (end time is 1 hour after the start)
  calendar: { start: '20261203T110000', end: '20261203T120000', timezone: 'Asia/Kolkata' },
};

export function mapsUrl() {
  const q = encodeURIComponent(`${wedding.venue} ${wedding.place}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

export function calendarUrl() {
  const title = `Nikkah of ${wedding.groom.name} & ${wedding.bride.name}`;
  const details = `You are warmly invited to the Nikkah of ${wedding.groom.name} and ${wedding.bride.name}.`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${wedding.calendar.start}/${wedding.calendar.end}`,
    ctz: wedding.calendar.timezone,
    location: `${wedding.venue}, ${wedding.place}`,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function whatsappUrl(pageUrl) {
  const text =
    `You are warmly invited to the Nikkah of ${wedding.groom.name} & ${wedding.bride.name}\n` +
    `${wedding.dayLabel}, ${wedding.dateLabel}, ${wedding.timeLabel}\n` +
    `${wedding.venue}, ${wedding.place}\n\n${pageUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
