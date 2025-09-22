import type { Metadata } from 'next';
import './globals.css';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export const metadata: Metadata = {
  title: 'Sean Salvador — Portfolio',
  description: 'USC MSCS (AI) • Software Engineer',
  icons: { icon: '/favicon.ico' },
  metadataBase: new URL('https://example.com')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
