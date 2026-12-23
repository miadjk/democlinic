import type { Metadata, Viewport } from 'next';
import { Caveat, Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-jakarta',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
  display: 'swap',
});
const caveat = Caveat({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-caveat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mati City Medical Clinic — Modern, Patient-First Healthcare (Demo)',
  description:
    'Design demo / concept website for a fictional clinic in Mati City, Davao Oriental: services, doctors, booking, FAQ, and location. Not a real clinic.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#E8F3EE' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
