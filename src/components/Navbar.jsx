import React, { useState, useEffect, useRef } from 'react';
import { personalInfo } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';
import { Menu, X, ArrowUpRight, Sparkles, Code2 } from 'lucide-react';
import gsap from 'gsap';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const mobileMenuRef = useRef(null);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Scrollspy active section
      const sections = ['hero', 'about', 'skills', 'projects', 'education', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP animation for mobile menu toggle
  useEffect(() => {
    if (isOpen && mobileMenuRef.current) {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -20, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: 'power2.out' }
      );
    }
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 lg:px-8 pt-3 sm:pt-4 transition-all duration-300">
      <div 
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled 
            ? 'glass-nav shadow-lg py-2.5 px-3.5 md:px-4 lg:px-5' 
            : 'bg-transparent py-3 px-3 md:px-4 border border-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-2 md:gap-3">
          {/* Logo */}
          <a 
            href="#hero" 
            className="group flex items-center gap-2.5 lg:gap-3 focus:outline-none shrink-0"
          >
            <div className="hidden min-[360px]:flex relative items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white font-extrabold text-sm lg:text-base shadow-glow-purple group-hover:scale-105 transition-all shrink-0">
              <span className="tracking-tighter font-heading">SJ</span>
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-60 blur-sm transition-opacity" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-heading font-bold text-sm tracking-tight whitespace-nowrap group-hover:text-purple-400 transition-colors">
                {personalInfo.name}
              </span>
              <span className="text-[10px] text-muted tracking-wider uppercase font-semibold whitespace-nowrap">
                Front-End Dev
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1.5 px-1.5 lg:px-3 py-1 lg:py-1.5 rounded-full glass-subcard backdrop-blur-md">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-2.5 lg:px-3.5 py-1.5 rounded-full text-[11px] lg:text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-gradient-to-r from-indigo-600 to-purple-600 shadow-glow-purple'
                      : 'text-secondary hover:text-primary hover:bg-purple-500/10'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Actions: Theme Toggle + Contact CTA */}
          <div className="flex items-center gap-2 lg:gap-3 shrink-0">
            {/* Theme Toggle Component */}
            <ThemeToggle />

            {/* Quick Contact Button */}
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 hover:from-indigo-500 hover:to-purple-500 shadow-glow-purple transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle mobile menu"
              className="md:hidden p-2 rounded-xl glass-subcard text-secondary hover:text-primary transition-all"
            >
              {isOpen ? <X className="w-5 h-5 text-purple-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div
            ref={mobileMenuRef}
            className="md:hidden mt-3 p-4 rounded-2xl glass-panel shadow-2xl flex flex-col gap-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-secondary hover:text-primary hover:bg-purple-500/10 transition-all"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-4 h-4 text-purple-400 opacity-60" />
              </a>
            ))}
            <div className="pt-2 border-t border-indigo-500/10 flex flex-col gap-2">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 shadow-glow-purple"
              >
                <span>Hire Siddharth</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
