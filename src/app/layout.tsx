import type { Metadata } from 'next';
import './globals.css';

const desc = 'Aymen Muhammed, Information Systems student at Addis Ababa University. Backend development with Go, Node.js and PostgreSQL, plus practical cybersecurity.';
export const metadata: Metadata = {
  title: 'Aymen Muhammed | Backend Developer',
  description: desc,
  metadataBase: new URL('https://aymenmuhammed.vercel.app'),
  openGraph: { title: 'Aymen Muhammed | Backend Developer', description: desc, type: 'website' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-surface font-body-md text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">{children}</body>
    </html>
  );
}
