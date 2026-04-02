import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TESTEST',
  description: 'A modern Next.js application built with TypeScript',
  keywords: ['Next.js', 'React', 'TypeScript'],
  authors: [{ name: 'TESTEST Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}