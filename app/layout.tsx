import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Pinyon_Script, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const pinyon = Pinyon_Script({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#4A1827',
};

export const metadata: Metadata = {
  title: 'Thabo & Moipone — Engagement Luncheon',
  description:
    'A celebration of love and culture (AmaNdebele × VhaVenda). You are warmly invited to our Engagement Luncheon.',
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'Thabo & Moipone — Engagement Luncheon',
    description: 'A celebration of love, family & heritage.',
    type: 'website',
    images: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/assets/roses-color.jpg`, width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${pinyon.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
