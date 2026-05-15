import { motion } from 'motion/react';
import type { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const links: { label: Page; display: string }[] = [
    { label: 'portfolio', display: 'PORTFOLIO' },
    { label: 'services', display: 'SERVICES' },
    { label: 'about', display: 'ABOUT' },
    { label: 'contact', display: 'CONTACT' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-surface/80 backdrop-blur-md border-b border-brand-outline/30">
      <div className="flex justify-between items-center px-6 md:px-margin-desktop py-6 w-full max-w-[1440px] mx-auto">
        <button 
          onClick={() => onPageChange('home')}
          className="font-display text-2xl font-bold tracking-tighter text-brand-primary"
        >
          twntynine
        </button>
        
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => onPageChange(link.label)}
              className={`font-sans text-xs font-semibold uppercase tracking-widest transition-colors duration-300 ${
                currentPage === link.label 
                  ? 'text-brand-primary border-b border-brand-primary pb-1' 
                  : 'text-brand-on-surface-variant hover:text-brand-primary'
              }`}
            >
              {link.display}
            </button>
          ))}
        </div>

        <button 
          onClick={() => onPageChange('contact')}
          className="bg-brand-primary text-white font-sans text-xs font-semibold uppercase tracking-widest px-6 py-3 transition-transform duration-200 active:scale-95"
        >
          INQUIRE
        </button>
      </div>
    </nav>
  );
}
