import 'bootstrap/dist/css/bootstrap.min.css';
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from '@/components/Navbar';
import Footer from '@/components/footer';

import { Poppins } from 'next/font/google';

const poppins = Poppins({
  weight: ['300', '400', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'CareerLog - Job Tracker',
  description: 'Pantau lamaran kerjamu dengan estetik.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${poppins.className} d-flex flex-column min-vh-100`}>
        <Navbar />
        
          <main className="flex-grow-1">
            {children}
          </main>
        <Footer />
      </body>
    </html>
  );
}