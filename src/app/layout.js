import { Amita, Playfair_Display, Great_Vibes } from 'next/font/google';
import './globals.css';

const amita = Amita({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-amita',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
  display: 'swap',
});

export const metadata = {
  title: 'Ishwara & Ganesh Prasadh - Wedding Invitation',
  description:
    'Join us in celebrating the wedding of Ishwara Adhikari and Ganesh Prasadh Koirala.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${amita.variable} ${playfairDisplay.variable} ${greatVibes.variable}`}
    >
      <body className="font-[var(--font-display)] antialiased">
        {children}
      </body>
    </html>
  );
}
