import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Videos', href: '#videos' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleMobileNav = (href) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      // Close menu first so the drawer doesn't block scroll calculation
      setIsOpen(false);
      // Small delay to let the drawer animate out before scrolling
      setTimeout(() => {
        const navbarHeight = 72; // approximate fixed navbar height
        const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }, 150);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-white/95 backdrop-blur-sm py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 flex-shrink-0"
          >
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center border-2 border-primary flex-shrink-0">
              <span className="text-primary font-heading font-bold text-xl">A</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-heading text-lg md:text-xl lg:text-2xl font-black text-primary leading-none tracking-tight">Amritha Surabhi</h1>
              <p className="text-[10px] md:text-xs text-accent font-bold tracking-widest uppercase mt-0.5">Ayurvedha &amp; Siddha Hospital</p>
            </div>
            <div className="sm:hidden">
              <h1 className="font-heading text-base font-black text-primary leading-none">Amritha Surabhi</h1>
            </div>
          </motion.div>

          {/* Desktop Menu — shows at 1024px+ */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-5 2xl:space-x-7">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  const id = link.href.replace('#', '');
                  const el = document.getElementById(id);
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 72;
                    window.scrollTo({ top, behavior: 'smooth' });
                  }
                }}
                whileHover={{ scale: 1.05, color: '#1F5D4E' }}
                whileTap={{ scale: 0.95 }}
                className="text-text-color font-semibold transition-colors text-[11px] xl:text-sm uppercase tracking-wider cursor-pointer"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('booking');
                if (el) {
                  const top = el.getBoundingClientRect().top + window.scrollY - 72;
                  window.scrollTo({ top, behavior: 'smooth' });
                }
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-4 xl:px-5 py-2.5 rounded-full font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 flex items-center gap-2 text-[11px] xl:text-sm whitespace-nowrap cursor-pointer"
            >
              <Phone size={15} />
              <span>Book Appointment</span>
            </motion.a>
          </div>

          {/* Mobile / Tablet Hamburger — shows below 1024px */}
          <div className="lg:hidden flex items-center gap-3">
            <motion.a
              href="tel:09442707317"
              whileTap={{ scale: 0.9 }}
              className="p-2 bg-primary/10 text-primary rounded-full sm:flex hidden items-center justify-center"
            >
              <Phone size={18} />
            </motion.a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-color hover:text-primary focus:outline-none p-1.5 rounded-lg transition-colors"
              aria-label="Toggle navigation"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer — visible below 1024px */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-2xl overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-1">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMobileNav(link.href);
                  }}
                  className="flex items-center px-4 py-3.5 text-base font-semibold text-text-color hover:bg-secondary hover:text-primary rounded-xl transition-all"
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="pt-3 px-2"
              >
                <a
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    handleMobileNav('#booking');
                  }}
                  className="block w-full text-center bg-primary text-white px-6 py-4 rounded-xl font-bold text-base shadow-xl shadow-primary/20 hover:bg-primary/90 transition-colors"
                >
                  Book Appointment
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
