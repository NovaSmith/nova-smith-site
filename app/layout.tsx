import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import ExhibitionBanner from '@/components/ExhibitionBanner';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Nova Smith',
  description: 'Contemporary metalwork, sculptural objects, and material studies by Nova Smith.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 md:px-14 h-20 flex items-center justify-between">
            <Link
              href="/"
              className="text-sm md:text-base tracking-widest uppercase font-normal text-neutral-900 hover:opacity-60 transition-opacity"
            >
              Nova Smith
            </Link>
            <nav className="flex items-center gap-7 md:gap-10 text-sm text-neutral-600">
              <Link href="/" className="hover:text-neutral-900 transition-colors">
                Works
              </Link>
              <Link href="/shop" className="hover:text-neutral-900 transition-colors">
                Shop
              </Link>
              <Link href="/about" className="hover:text-neutral-900 transition-colors">
                About
              </Link>
            </nav>
          </div>
          <ExhibitionBanner />
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
