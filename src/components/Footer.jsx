import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUp, Heart, Sparkles, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-main overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand / Copyright */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xs">
              SJ
            </div>
            <span className="font-heading font-bold text-sm text-primary">
              {personalInfo.name}
            </span>
          </div>
          <p className="text-xs text-muted mt-1">
            Front-End Developer | Junior Web Developer • Kota, Rajasthan
          </p>
          <p className="text-[11px] text-muted/70 mt-1">
            © {new Date().getFullYear()} Siddharth Jain. All rights reserved.
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-secondary">
          <a href="#hero" className="hover:text-purple-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-purple-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-purple-400 transition-colors">Projects</a>
          <a href="#education" className="hover:text-purple-400 transition-colors">Education</a>
          <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-subcard text-xs font-semibold text-secondary hover:text-primary hover:border-purple-500/60 transition-all"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
        </button>

      </div>
    </footer>
  );
}
