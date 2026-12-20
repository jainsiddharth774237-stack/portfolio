import React, { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import BackgroundEffects from './components/BackgroundEffects';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Refresh ScrollTrigger once fonts and DOM settle to avoid desync
    const handleRefresh = () => {
      ScrollTrigger.refresh();
    };

    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', handleRefresh);
    }

    const t1 = setTimeout(handleRefresh, 100);
    const t2 = setTimeout(handleRefresh, 500);

    return () => {
      window.removeEventListener('load', handleRefresh);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <ThemeProvider>
      <div className="relative min-h-screen text-primary transition-colors duration-300 selection:bg-purple-500/30 selection:text-purple-300">
        {/* Dynamic Theme-Aware Ambient Background */}
        <BackgroundEffects />

        {/* Global Floating Header */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Fixed Floating Back-to-Top Button */}
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}
