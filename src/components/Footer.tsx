import type { Page } from '../types';

interface FooterProps {
  onPageChange: (page: Page) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const socialLinks = [
    { label: 'INSTAGRAM', href: 'https://instagram.com' },
    { label: 'WHATSAPP', href: 'https://wa.me' },
    { label: 'TIKTOK', href: 'https://tiktok.com' },
  ];

  return (
    <footer className="w-full bg-brand-surface border-t border-brand-outline/20">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-margin-desktop py-12 w-full max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-baseline gap-4 mb-8 md:mb-0 text-center md:text-left">
          <button 
            onClick={() => onPageChange('home')}
            className="font-display text-xl font-bold text-brand-primary tracking-tight"
          >
            twntynine project
          </button>
          <span className="hidden md:inline text-brand-on-surface-variant/30 text-xs">/</span>
          <span className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-brand-on-surface-variant/70 text-center">
            © 2026 TWNTYNINE PROJECT. ALL RIGHTS RESERVED.
          </span>
        </div>
        
        <div className="flex flex-wrap justify-center md:justify-end gap-6 md:gap-8">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-sans text-[10px] font-semibold uppercase tracking-[0.15em] text-brand-on-surface-variant hover:text-brand-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
