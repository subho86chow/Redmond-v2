import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onBookNowClick: () => void;
  activeSection: string;
}

export default function Header({ onBookNowClick, activeSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          setIsScrolled(window.scrollY > 20);
        });
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#reserve-your-slot" },
    { name: "Blog", href: "#journal" },
  ];

  return (
    <header className="fixed top-5 lg:top-10 left-0 w-full z-50 px-5 sm:px-10 lg:px-20">
      <div className="w-full relative flex items-center justify-between h-14 mx-auto">

        <a
          id="brand-logo-link"
          href="#home"
          className="flex items-center space-x-2.5 group flex-shrink-0"
        >
          <img
            src="/logo.png"
            alt="Red Monk Wellness"
            className="h-9 w-auto"
          />
        </a>

        <nav className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2">
          <motion.div
            className={`flex items-center justify-center rounded-full py-1 border overflow-hidden transition-colors duration-300 ${
              isScrolled
                ? "bg-black/30 backdrop-blur-xl border-white/10 shadow-lg"
                : "bg-black/20 backdrop-blur-xl border-white/8"
            }`}
            initial={{ width: 64 }}
            animate={{ width: 430 }}
            transition={{ type: "spring", bounce: 0.16, delay: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75, duration: 0.3 }}
              className="flex items-center"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-full text-[12px] uppercase tracking-[0.12em] font-medium whitespace-nowrap transition-all duration-200 ${
                    activeSection === link.href.slice(1) || (activeSection === "home" && link.name === "Home")
                      ? "text-white bg-white/10"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          </motion.div>
        </nav>

        <div className="flex lg:hidden items-center">
          <button
            id="mobile-menu-trigger"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 focus:outline-none transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-collapsible-menu"
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-3 bg-black/40 backdrop-blur-2xl border border-white/10 overflow-hidden shadow-xl rounded-2xl max-w-md mx-auto"
          >
            <div className="px-5 pt-4 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium tracking-wide transition-all ${
                    activeSection === link.href.slice(1)
                      ? "text-white bg-white/10"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <button
                  id="mobile-book-now-button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookNowClick();
                  }}
                  className="w-full text-center bg-primary-red hover:bg-deep-red text-white py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Book an Appointment
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
