import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#4A1827',
};

export const metadata: Metadata = {
  title: 'Thabo & Moipone — Lobola Celebration',
  description:
    'You are warmly invited to Thabo & Moipone’s Lobola Celebration on 24 April 2027 at 112 Summerset Estate, Bluehills, Midrand.',
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'Thabo & Moipone — Lobola Celebration',
    description: '24 April 2027 · 12:30 for 13:00 · 112 Summerset Estate, Bluehills, Midrand.',
    type: 'website',
    images: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/assets/roses-color.jpg`, width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Pinyon+Script&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
