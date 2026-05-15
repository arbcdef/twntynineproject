import type { Page } from '../types';

interface FooterProps {
  onPageChange: (page: Page) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const socialLinks = [
    { label: 'INSTAGRAM', href: '#' },
    { label: 'VIMEO', href: '#' },
    { label: 'LINKEDIN', href: '#' },
    { label: 'PRIVACY', href: '#' },
  ];

  return (
    <footer className="w-full bg-brand-surface border-t border-brand-primary">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-margin-desktop py-section w-full max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-4 mb-8 md:mb-0">
          <button 
            onClick={() => onPageChange('home')}
            className="font-display text-2xl font-bold text-brand-primary text-left"
          >
            twntynine
          </button>
          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-on-surface-variant">
            © 2024 TWNTYNINE MULTIMEDIA. ALL RIGHTS RESERVED.
          </span>
        </div>
        
        <div className="flex flex-wrap gap-8 md:gap-10">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-on-surface-variant hover:text-brand-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
