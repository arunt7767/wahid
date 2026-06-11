import type { Metadata } from 'next';
import { Cormorant_Garamond, Cairo, Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });
const cairo = Cairo({ subsets: ['latin', 'arabic'], weight: ['400', '500'], variable: '--font-arabic', display: 'swap' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-display',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'WĀHID',
  description: 'WĀHID — A one-of-one luxury marketplace with a premium Arabic-first experience.',
  metadataBase: new URL('https://wahid.ae')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body className={`${inter.variable} ${cormorant.variable} ${cairo.variable} font-body`}>
        {children}
      </body>
    </html>
  );
}
