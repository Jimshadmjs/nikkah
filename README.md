# Nikkah Invitation: Hashif CP & Fathima Shahana P P

A Next.js (App Router) invitation site with an opening envelope, arched cards, floral background,
live countdown, Google Maps and Calendar buttons, WhatsApp sharing and an optional music button.

## Run it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Put it online with Vercel

1. Create a new GitHub repository and upload everything in this folder.
2. Go to vercel.com, choose **Add New → Project** and import that repository.
3. Leave the settings as they are and press **Deploy**.
4. Vercel gives you a public link. Share that link with your guests.

You can also deploy from the terminal: `npx vercel --prod`

## Where things are

| What | File |
| --- | --- |
| Names, date, time, venue, map and calendar details | `lib/wedding.js` |
| The page itself | `app/page.js` |
| Colours, fonts, spacing, envelope design | `app/globals.css` |
| Floral background image | `public/images/floral-corner.svg` |
| Link preview card (WhatsApp, Instagram) | `app/opengraph-image.js` |

## Adding a couple illustration

1. Save a transparent PNG as `public/images/couple.png`.
2. In `lib/wedding.js`, change `coupleImage: null` to `coupleImage: '/images/couple.png'`.

It appears at the bottom right of the names card and the venue card.

## Notes

- The Nikkah time is set for 11:00 AM India time (+05:30), so the countdown is correct for guests anywhere.
- The Google Calendar entry lasts 1 hour. Change `end` in `lib/wedding.js` if you want a different length.
- Music is off until a guest taps the button.
