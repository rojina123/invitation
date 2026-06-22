import { Amita, Patrick_Hand, Great_Vibes } from 'next/font/google';
import './globals.css';

const amita = Amita({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-amita',
  display: 'swap',
});

const patrickHand = Patrick_Hand({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-patrick',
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
      className={`${amita.variable} ${patrickHand.variable} ${greatVibes.variable}`}
    >
      <body className="font-[var(--font-patrick)] antialiased">
        {children}
      </body>
    </html>
  );
}
