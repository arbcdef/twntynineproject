import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Page } from "../types";

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const links: { label: Page; display: string }[] = [
    { label: "portfolio", display: "PORTFOLIO" },
    { label: "services", display: "SERVICES" },
    { label: "about", display: "ABOUT" },
    { label: "contact", display: "CONTACT" },
  ];

  const handleNavClick = (page: Page) => {
    onPageChange(page);
    setIsOpen(false);
  };

  const containerVariants = {
    open: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
    closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
  };

  const itemVariants = {
    open: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
    closed: {
      y: 20,
      opacity: 0,
      transition: { duration: 0.3, ease: "easeIn" },
    },
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-surface/80 backdrop-blur-md border-b border-brand-outline/30">
      <div className="flex justify-between items-center px-6 md:px-margin-desktop py-6 w-full max-w-[1440px] mx-auto relative z-[70]">
        {/* LOGO */}
        <button
          onClick={() => handleNavClick("home")}
          className="font-display text-2xl font-bold tracking-tighter text-brand-primary"
        >
          twntynine
        </button>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => onPageChange(link.label)}
              className={`font-sans text-xs font-semibold uppercase tracking-widest transition-all duration-300 relative group ${
                currentPage === link.label
                  ? "text-brand-primary"
                  : "text-brand-on-surface-variant hover:text-brand-primary"
              }`}
            >
              {link.display}
              <span
                className={`absolute -bottom-1 left-0 h-[1px] bg-brand-primary transition-all duration-300 ${
                  currentPage === link.label
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          ))}
          <button
            onClick={() => onPageChange("contact")}
            className="bg-brand-primary text-white font-sans text-xs font-semibold uppercase tracking-widest px-6 py-3 transition-all duration-200 active:scale-95 hover:bg-black"
          >
            INQUIRE
          </button>
        </div>

        {/* FIXED HAMBURGER BUTTON */}
        <button
          className="md:hidden w-10 h-10 relative flex items-center justify-center z-[80] outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <div className="w-6 h-5 relative flex flex-col justify-between items-center">
            <motion.span
              animate={isOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-brand-primary block origin-center"
            />
            <motion.span
              animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
              className="w-full h-0.5 bg-brand-primary block"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-brand-primary block origin-center"
            />
          </div>
        </button>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 h-screen w-screen bg-brand-surface z-[60] flex flex-col items-center justify-center md:hidden"
          >
            <motion.div
              variants={containerVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col items-center gap-8"
            >
              {links.map((link) => (
                <motion.button
                  key={link.label}
                  variants={itemVariants}
                  onClick={() => handleNavClick(link.label)}
                  className={`font-display text-4xl font-bold tracking-tighter ${
                    currentPage === link.label
                      ? "text-brand-primary"
                      : "text-brand-on-surface-variant"
                  }`}
                >
                  {link.display}
                </motion.button>
              ))}
              <motion.button
                variants={itemVariants}
                onClick={() => handleNavClick("contact")}
                className="mt-6 bg-brand-primary text-white font-sans text-sm font-bold uppercase tracking-[0.2em] px-12 py-5 shadow-xl shadow-brand-primary/10"
              >
                INQUIRE
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
