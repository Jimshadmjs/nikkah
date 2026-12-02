import './globals.css';
import { Cormorant_Garamond, Amiri, Raleway } from 'next/font/google';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const arabic = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

const label = Raleway({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-raleway',
  display: 'swap',
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

const title = 'Hashif & Fathima Shahana · Nikkah Invitation';
const description =
  'You are warmly invited to the Nikkah of Hashif CP and Fathima Shahana P P. Thursday, 3 December 2026, 11:00 AM, KR Auditorium, BP Angadi.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#EEDFC6',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${arabic.variable} ${label.variable}`}>
      <body>{children}</body>
    </html>
  );
}
