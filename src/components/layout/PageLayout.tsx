import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  showFooter?: boolean;
  showNavbar?: boolean;
}

/**
 * PageLayout component that provides consistent layout structure
 * with optional header and footer
 */
const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  className = '',
  showFooter = true,
  showNavbar = true,
}) => {
  return (
    <div className="min-h-screen flex flex-col">
      {showNavbar && <Navbar />}
      <main className={`flex-grow ${className}`}>
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
};

export default PageLayout;
