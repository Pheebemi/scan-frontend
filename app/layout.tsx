import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Employment Form Data Entry',
  description: 'AI-powered employment form scanning and data entry',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <Link href="/" className="brand">
            <span className="logo">📄</span> FormScan
          </Link>
          <nav>
            <Link href="/entry">New</Link>
            <Link href="/records">Records</Link>
            <Link href="/export">Export</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
