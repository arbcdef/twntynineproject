import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants, useScroll, useMotionValueEvent } from "framer-motion";
import type { Page } from "../types";

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const isTransparent = currentPage === 'home' && !isScrolled;

  const links: { label: Page; display: string }[] = [
    { label: "portfolio", display: "PORTFOLIO" },
    { label: "services", display: "SERVICES" },
    { label: "about", display: "ABOUT" },
  ];

  const handleNavClick = (page: Page) => {
    onPageChange(page);
    setIsOpen(false);
  };

  const containerVariants: Variants = {
    open: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
    closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
  };

  const itemVariants: Variants = {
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
    <motion.nav 
      initial={false}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50"
    >
      {/* Animated Background Layer */}
      <motion.div
        initial={false}
        animate={{ 
          opacity: isTransparent ? 0 : 1,
          y: isTransparent ? -10 : 0 
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-brand-surface/80 backdrop-blur-md border-b border-brand-outline/10 shadow-lg shadow-black/5 pointer-events-none"
      />

      <motion.div 
        animate={{ 
          paddingTop: isScrolled ? "0.75rem" : "1.5rem",
          paddingBottom: isScrolled ? "0.75rem" : "1.5rem"
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex justify-between items-center px-6 md:px-margin-desktop w-full max-w-[1440px] mx-auto relative z-[70]"
      >
        {/* LOGO */}
        <motion.button
          onClick={() => handleNavClick("home")}
          animate={{ color: isTransparent && !isOpen ? "#ffffff" : "#000000" }}
          transition={{ duration: 0.6 }}
          className="font-display text-2xl font-bold tracking-tighter"
        >
          twntynine project
        </motion.button>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <motion.button
              key={link.label}
              onClick={() => onPageChange(link.label)}
              animate={{ 
                color: currentPage === link.label
                  ? (isTransparent ? "#ffffff" : "#000000")
                  : (isTransparent ? "rgba(255, 255, 255, 0.7)" : "rgba(0, 0, 0, 0.5)")
              }}
              transition={{ duration: 0.6 }}
              className="font-sans text-xs font-semibold uppercase tracking-widest relative group"
            >
              {link.display}
              <motion.span
                animate={{ 
                  backgroundColor: isTransparent ? "#ffffff" : "#000000",
                  width: currentPage === link.label ? "100%" : "0%"
                }}
                className="absolute -bottom-1 left-0 h-[1px] transition-all duration-300 group-hover:w-full"
              />
            </motion.button>
          ))}
          <motion.button
            onClick={() => onPageChange("contact")}
            animate={{ 
              backgroundColor: isTransparent ? "transparent" : "#000000",
              color: isTransparent ? "#ffffff" : "#ffffff",
              borderColor: isTransparent ? "rgba(255, 255, 255, 0.5)" : "#000000"
            }}
            transition={{ duration: 0.6 }}
            className="font-sans text-xs font-semibold uppercase tracking-widest px-6 py-3 border active:scale-95 hover:opacity-80"
          >
            INQUIRE
          </motion.button>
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
              className={`w-full h-0.5 block origin-center transition-colors duration-300 ${
                isTransparent && !isOpen ? "bg-white" : "bg-brand-primary"
              }`}
            />
            <motion.span
              animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
              className={`w-full h-0.5 block transition-colors duration-300 ${
                isTransparent && !isOpen ? "bg-white" : "bg-brand-primary"
              }`}
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
              className={`w-full h-0.5 block origin-center transition-colors duration-300 ${
                isTransparent && !isOpen ? "bg-white" : "bg-brand-primary"
              }`}
            />
          </div>
        </button>
      </motion.div>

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
    </motion.nav>
  );
}
