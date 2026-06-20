import React from 'react';
import Providers from './providers';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import './globals.css';

export const metadata = {
  title: 'ITMS - Internal Ticket Management',
  description: 'Internal Ticket Management System',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50">
        <Providers>
          <Header />
          <main className="flex-1 w-full">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
