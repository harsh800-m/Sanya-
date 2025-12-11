import type { Metadata } from 'next';
import { Quicksand, Dancing_Script } from 'next/font/google';
import './globals.css';
import { MotionProvider } from '@/components/providers/MotionProvider';

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-quicksand',
  display: 'swap',
});

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-dancing-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Happy Birthday, Sanya 🌻',
  description:
    'A pookie birthday surprise filled with sunflowers, silly moments, and love.',
  openGraph: {
    title: 'Happy Birthday, Sanya',
    description: 'A special birthday surprise for Sanya',
    images: ['/media/og-image.jpg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Happy Birthday, Sanya',
    description: 'A special birthday surprise for Sanya',
    images: ['/media/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${quicksand.variable} ${dancingScript.variable}`}>
      <body className="bg-cream text-charcoal font-sans antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
