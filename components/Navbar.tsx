'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'stack', 'projects', 'experience', 'services', 'contact'];
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 300 && rect.bottom >= 100) {
            current = section;
          }
        }
      }
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'stack', label: 'Stack' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-6 py-3 md:py-4 bg-slate-950/30 backdrop-blur-md border-b border-slate-800/50"
      >
        {/* Left: Name / Logo */}
        <div
          className="flex justify-start items-center text-lg md:text-xl font-bold cursor-pointer tracking-tight relative group"
          onClick={() => scrollTo('hero')}
        >
          <span className="text-white group-hover:opacity-0 transition-opacity duration-300">Mit Mirani</span>
          <span className="absolute left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-pink-500">Mit Mirani</span>
        </div>

        {/* Center: Navigation Links - Desktop */}
        <div className="hidden md:flex justify-center items-center gap-6 md:gap-8 text-sm font-medium tracking-widest text-slate-400 font-heading">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative pb-1 transition-colors hover:cursor-pointer hover:text-blue-400 ${activeSection === item.id ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]' : ''}`}
            >
              {item.label.toUpperCase()}
              <span
                className={`absolute left-0 -bottom-1 w-full h-[2px] bg-blue-500 shadow-[0_0_10px_2px_rgba(59,130,246,0.6)] transition-transform duration-300 origin-left ${activeSection === item.id ? 'scale-x-100' : 'scale-x-0'}`}
              ></span>
            </button>
          ))}
        </div>

        {/* Right: Hire Me Button - Desktop */}
        <div className="hidden md:flex justify-end items-center">
          <Button onClick={() => scrollTo('contact')} className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">
            Hire Me
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[57px] left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/50 md:hidden"
          >
            <div className="flex flex-col py-4 px-4">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => scrollTo(item.id)}
                  className={`py-3 px-4 text-left text-base font-medium tracking-wide transition-colors rounded-lg ${
                    activeSection === item.id
                      ? 'text-blue-400 bg-slate-800/50'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                onClick={() => scrollTo('contact')}
                className="mt-2 py-3 px-4 text-center text-base font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
              >
                Hire Me
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
