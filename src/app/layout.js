"use client";
import { useEffect } from 'react';
import dynamic from 'next/dynamic';
// Navbar is a heavy client component with interactive state; load only in browser
const HajjNavbar = dynamic(() => import('./components/Navbar'), { ssr: false });
import Home from './page';
import Footer from './components/Footer';

export default function RootLayout({ children }) {
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <HajjNavbar />
        <main style={{ paddingTop: '70px' }}>

          {children}
          <Footer/>
        </main>
      </body>
    </html>
  );
}