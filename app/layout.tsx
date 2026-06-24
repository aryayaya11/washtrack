import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  title: 'WashTrack — Platform Laundry Tracking untuk Mahasiswa Kos',
  description:
    'WashTrack menghubungkan laundry sekitar kos dengan mahasiswa. Tracking real-time, notifikasi WhatsApp otomatis, QR Code, dan price comparison dalam satu platform.',
  keywords: ['laundry', 'mahasiswa', 'kos', 'tracking', 'WashTrack', 'KosLaundry'],
  authors: [{ name: 'WashTrack Team' }],
  openGraph: {
    title: 'WashTrack — Platform Laundry Tracking',
    description: 'Tracking laundry real-time, notifikasi WA otomatis, dan bandingkan harga terbaik.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`scroll-smooth ${plusJakartaSans.variable} ${spaceGrotesk.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased font-sans" suppressHydrationWarning>{children}</body>
    </html>
  );
}
