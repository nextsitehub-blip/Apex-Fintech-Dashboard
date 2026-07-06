import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export default function Navigation({ activePage, setActivePage }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Solutions', value: 'solutions' },
    { label: 'Platform', value: 'platform' },
    { label: 'Dashboard', value: 'dashboard' },
    { label: 'Analytics', value: 'analytics' },
    { label: 'Pricing', value: 'pricing' },
    { label: 'Resources', value: 'resources' },
    { label: 'About', value: 'about' },
    { label: 'Contact', value: 'contact' },
  ];

  const handleNavClick = (pageVal: string) => {
    setActivePage(pageVal);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        scrolled
          ? 'bg-[#09090B]/85 border-b border-white/8 backdrop-blur-xl py-3.5 shadow-xl shadow-black/40'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          id="nav-logo"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-tr from-[#3B82F6] to-[#00E676] p-[1.5px] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(0,230,118,0.3)]">
            <div className="w-full h-full bg-[#09090B] rounded-[7px] flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#00E676] transition-transform duration-300 group-hover:scale-110" />
            </div>
          </div>
          <div className="text-left">
            <span className="font-sans font-bold text-lg tracking-tight text-white block leading-none">APEX</span>
            <span className="font-mono text-[9px] tracking-widest text-[#B5B5B5]/60 block mt-0.5 uppercase">CAPITAL</span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1.5 bg-white/[0.03] border border-white/5 rounded-full px-2 py-1.5 backdrop-blur-md relative">
          {navItems.map((item) => {
            const isActive = activePage === item.value;
            return (
              <button
                key={item.value}
                id={`nav-item-${item.value}`}
                onClick={() => handleNavClick(item.value)}
                className={`px-4 py-2 rounded-full font-sans text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer relative focus:outline-none ${
                  isActive ? 'text-white' : 'text-[#B5B5B5] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBg"
                    className="absolute inset-0 bg-white/10 rounded-full shadow-inner"
                    style={{ zIndex: -1 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-4">
          <motion.button
            id="nav-cta-demo"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleNavClick('contact')}
            className="group relative px-5 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wide text-[#09090B] bg-[#00E676] overflow-hidden shadow-[0_4px_20px_rgba(0,230,118,0.2)] transition-all duration-300 hover:shadow-[0_4px_25px_rgba(0,230,118,0.45)] cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Request Demo
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-emerald-400 to-[#00E676] transition-transform duration-500 ease-out" />
          </motion.button>
        </div>

        {/* Mobile Navigation Toggle */}
        <button
          id="mobile-nav-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl text-[#B5B5B5] hover:text-white hover:bg-white/5 border border-white/5 bg-white/[0.02] transition-all cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden absolute top-full left-0 right-0 bg-[#09090B]/95 border-b border-white/8 px-6 py-6 flex flex-col gap-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item, idx) => {
                const isActive = activePage === item.value;
                return (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.2 }}
                    key={item.value}
                    onClick={() => handleNavClick(item.value)}
                    className={`w-full text-left px-4 py-3 min-h-[44px] flex items-center rounded-xl font-sans text-sm font-medium tracking-wide transition-all ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-[#B5B5B5] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
            </div>
            <div className="h-[1px] bg-white/5 my-1" />
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNavClick('contact')}
              className="w-full flex items-center justify-center gap-2 py-3 min-h-[44px] rounded-xl bg-[#00E676] text-[#09090B] font-sans text-sm font-semibold tracking-wide hover:opacity-95 transition-all cursor-pointer"
            >
              Request Demo
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
