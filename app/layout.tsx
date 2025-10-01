import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import LayoutClient from '@/components/LayoutClient';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MediCare - Medical Appointment Booking',
  description: 'Book appointments with top medical professionals',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          <LayoutClient>{children}</LayoutClient>
        </main>
        <Toaster />
      </body>
    </html>
  );
}
