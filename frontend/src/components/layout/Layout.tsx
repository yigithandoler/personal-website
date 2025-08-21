import React from 'react';
import Header from './Header';
import { Press_Start_2P } from 'next/font/google'

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
})

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className={`min-h-screen flex flex-col ${pressStart2P.className}`}>
      <Header  />
      <main className="flex-grow bg-gradient-to-b from-gray-900 to-gray-600">
        {children}
      </main>
    </div>
  );
};

export default Layout;

