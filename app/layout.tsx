import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import SiteChrome from '@/components/layout/SiteChrome';
import { STUDIO_INFO } from '@/data/studioData';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: `STORIES BY TJ | Luxury Wedding & Storytelling Photography`,
  description: `Where Every Frame Becomes Forever. Bespoke wedding stories, destination celebrations, and fine-art portraits by TJ.`,
  keywords: [
    'Stories by TJ',
    'TJ photography',
    'luxury wedding photography',
    'destination wedding photographer',
    'fine art portrait photography',
    'Lake Como wedding photographer',
    'editorial wedding stories'
  ],
  authors: [{ name: 'Stories by TJ' }],
  openGraph: {
    title: `STORIES BY TJ — Where Every Frame Becomes Forever`,
    description: 'International luxury wedding & fine-art photography stories by TJ.',
    url: 'https://storiesbytj.com',
    siteName: 'STORIES BY TJ',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Stories by TJ Photography',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-[#FAF8F5] text-[#171717] min-h-screen flex flex-col font-sans selection:bg-[#A5282C] selection:text-white">
        <SiteChrome><Navbar /></SiteChrome>
        <main className="flex-grow pt-0">{children}</main>
        <SiteChrome>
          <Footer />
          <WhatsAppButton />
        </SiteChrome>
      </body>
    </html>
  );
}
