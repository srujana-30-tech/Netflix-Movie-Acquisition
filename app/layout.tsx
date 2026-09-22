import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'CineScope — Netflix-Style Content Acquisition Dashboard',
  description: 'Production-quality predictive movie acquisition platform utilizing machine learning, live TMDB metadata, YouTube engagement signals, and audience sentiment analysis.',
  keywords: ['Movie Acquisition', 'Content Analytics', 'Data Science', 'Machine Learning', 'TMDB', 'Streaming Fit', 'CineScope'],
  openGraph: {
    title: 'CineScope — Content Acquisition Intelligence',
    description: 'AI-driven streaming fit evaluation & movie acquisition decision dashboard.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-brand-dark text-foreground min-h-screen flex flex-col selection:bg-brand-cyan selection:text-black">
        <Navbar />
        <main className="flex-1 pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
