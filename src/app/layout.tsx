import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import Toaster from '@/components/Toaster';
import CustomCursor from '@/components/CustomCursor';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://jafferali.com'),
  title: {
    default: 'Jaffer Ali - Full-Stack Developer',
    template: '%s | Jaffer Ali',
  },
  description:
    'Full-Stack Developer specializing in Next.js, TypeScript, React, and modern web applications.',
  keywords: [
    'Jaffer Ali',
    'Full-Stack Developer',
    'Next.js',
    'React',
    'TypeScript',
    'Web Development',
    'Portfolio',
  ],
  authors: [{ name: 'Jaffer Ali' }],
  creator: 'Jaffer Ali',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_BASE_URL || 'https://jafferali.com',
    siteName: 'Jaffer Ali Portfolio',
    title: 'Jaffer Ali - Full-Stack Developer',
    description:
      'Full-Stack Developer specializing in Next.js, TypeScript, React, and modern web applications.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Jaffer Ali - Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jaffer Ali - Full-Stack Developer',
    description:
      'Full-Stack Developer specializing in Next.js, TypeScript, React, and modern web applications.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} bg-[#0f0f23] text-white`}>
        <ThemeProvider>
          <CustomCursor />
          <Header />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
