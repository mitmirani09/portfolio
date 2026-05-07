'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');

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

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'stack', label: 'STACK' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'experience', label: 'EXPERIENCE' },
    { id: 'services', label: 'SERVICES' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-slate-950/30 backdrop-blur-md border-b border-slate-800/50"
    >
      {/* Left: Name / Logo */}
      <div
        className="w-1/3 hidden md:flex justify-start items-center text-xl font-bold cursor-pointer tracking-tight relative group"
        onClick={() => scrollTo('hero')}
      >
        <span className="text-white group-hover:opacity-0 transition-opacity duration-300">Mit Mirani</span>
        <span className="absolute left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-pink-500">Mit Mirani</span>
      </div>

      {/* Center: Navigation Links */}
      <div className="w-full md:w-1/3 flex justify-center items-center gap-6 md:gap-8 text-sm font-medium tracking-widest text-slate-400 font-heading">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`relative pb-1 transition-colors hover:cursor-pointer hover:text-blue-400 ${activeSection === item.id ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]' : ''}`}
          >
            {item.label}
            {/* Active/Hover Underline */}
            <span
              className={`absolute left-0 -bottom-1 w-full h-[2px] bg-blue-500 shadow-[0_0_10px_2px_rgba(59,130,246,0.6)] transition-transform duration-300 origin-left ${activeSection === item.id ? 'scale-x-100' : 'scale-x-0'}`}
            ></span>
          </button>
        ))}
      </div>

      {/* Right: Hire Me Button */}
      <div className="w-1/3 hidden md:flex justify-end items-center">
        <Button onClick={() => scrollTo('contact')} className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">
          Hire Me
        </Button>
      </div>
    </motion.nav>
  );
}
