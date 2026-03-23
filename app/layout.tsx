import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import './globals.css';
import styles from './layout.module.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-cormorant',
  weight: ['500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'PHINIES BEAUTY AND HAIR',
    template: '%s | PHINIES BEAUTY AND HAIR',
  },
  description:
    'Luxury hair & beauty experience in Mallam Station. Wigs, installs, sew-ins, lashes, brows, bridal glam, and premium products.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={styles.pageShell}>
      <body className={`${inter.variable} ${cormorant.variable}`}>
        <a className={styles.skipLink} href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className={styles.main}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

