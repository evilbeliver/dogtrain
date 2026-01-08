import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'DogTrain - Professional Dog Training Services',
  description: 'Expert dog training programs for family pets, hunting dogs, and protection dogs. Led by certified trainer Sarah Mitchell with 15+ years of experience.',
  keywords: ['dog training', 'professional dog trainer', 'family pet training', 'hunting dog training', 'protection dog training'],
  authors: [{ name: 'DogTrain' }],
  openGraph: {
    title: 'DogTrain - Professional Dog Training Services',
    description: 'Expert dog training programs tailored to your needs',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans flex flex-col min-h-screen`}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
