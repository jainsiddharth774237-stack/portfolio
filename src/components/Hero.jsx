import React, { useEffect, useRef, useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  ArrowRight, 
  Sparkles, 
  Download, 
  MapPin, 
  Phone, 
  Mail, 
  Check, 
  Copy, 
  Terminal, 
  Code2, 
  Cpu, 
  ExternalLink 
} from 'lucide-react';
import gsap from 'gsap';

export default function Hero() {
  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const cardRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const developerCode = `const developer = {
  name: "${personalInfo.name}",
  role: "Front-End Developer",
  location: "Kota, Rajasthan",
  education: "BCA (2nd Year, RTU)",
  coreStack: ["React.js", "Tailwind CSS", "GSAP", "JavaScript"],
  backendFoundations: ["Node.js", "API Integration", "MongoDB"],
  status: "Open to Entry-Level & Junior Roles",
  passion: "Pixel-perfect, high-performance UI & smooth motion"
};`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(badgeRef.current,
        { opacity: 0, y: -20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, clearProps: 'all' }
      )
      .fromTo(titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, clearProps: 'all' },
        '-=0.2'
      )
      .fromTo(descRef.current,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.5, clearProps: 'all' },
        '-=0.3'
      )
      .fromTo(ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, clearProps: 'all' },
        '-=0.2'
      )
      .fromTo(cardRef.current,
        { opacity: 0, y: 35, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.2)', clearProps: 'all' },
        '-=0.3'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const copyCode = () => {
    navigator.clipboard.writeText(developerCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Heading & CTAs */}
        <div className="lg:col-span-7 min-w-0 w-full flex flex-col items-start text-left">
          
          {/* Status Badge */}
          <div 
            ref={badgeRef}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-pill backdrop-blur-md mb-6 shadow-glow-purple"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold tracking-wide">
              {personalInfo.status}
            </span>
          </div>

          {/* Main Title */}
          <div ref={titleRef} className="space-y-3">
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider uppercase text-purple-400">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Hello, World! I am</span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
              <span className="text-primary">{personalInfo.name}</span>
              <br />
              <span className="text-gradient-purple-blue">
                Front-End Developer
              </span>
            </h1>

            <p className="text-base sm:text-lg text-secondary font-medium tracking-wide">
              Junior Web Developer & BCA Student • Kota, Rajasthan
            </p>
          </div>

          {/* Summary / Tagline */}
          <p 
            ref={descRef}
            className="mt-6 text-sm sm:text-base text-muted max-w-2xl leading-relaxed"
          >
            Passionate about crafting responsive, animated, and maintainable user interfaces using <strong className="text-primary font-semibold">React.js</strong>, <strong className="text-primary font-semibold">Tailwind CSS</strong>, and <strong className="text-primary font-semibold">GSAP</strong>. Solid foundational understanding of backend server architecture, REST APIs, and database connectivity.
          </p>

          {/* Quick Contact Chips */}
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-chip">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-secondary font-medium">{personalInfo.location}</span>
            </span>
            <a 
              href={`tel:${personalInfo.phone}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-chip hover:border-purple-400 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-secondary font-medium">{personalInfo.phone}</span>
            </a>
            <a 
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-chip hover:border-purple-400 transition-all"
            >
              <Mail className="w-3.5 h-3.5 text-sky-400" />
              <span className="text-secondary font-medium">{personalInfo.email}</span>
            </a>
          </div>

          {/* CTA Buttons */}
          <div 
            ref={ctaRef}
            className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 hover:from-indigo-500 hover:to-purple-500 shadow-glow-mix hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-secondary hover:text-primary glass-panel hover:border-purple-500/60 transition-all duration-300"
            >
              <span>Get In Touch</span>
              <Mail className="w-4 h-4 text-purple-400" />
            </a>
          </div>

          {/* Stack Pills */}
          <div className="mt-8 w-full max-w-full overflow-x-auto scrollbar-thin pb-2 text-xs text-muted">
            <div className="flex flex-nowrap items-center gap-2 w-max">
              {['React.js', 'Tailwind CSS', 'GSAP Motion', 'JavaScript ES6+', 'Figma'].map((tech) => (
                <span 
                  key={tech}
                  className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-semibold glass-chip"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Code Terminal Card */}
        <div ref={cardRef} className="lg:col-span-5 relative">
          
          {/* Subtle Ambient Back Glow */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 opacity-30 blur-xl group-hover:opacity-50 transition duration-500" />
          
          <div className="relative rounded-2xl glass-panel border border-indigo-500/30 shadow-2xl overflow-hidden">
            
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-indigo-500/20 bg-slate-950/50">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-xs text-muted flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-purple-400" />
                  siddharth-dev.js
                </span>
              </div>

              <button
                onClick={copyCode}
                className="flex items-center gap-1 text-[11px] font-mono text-muted hover:text-primary px-2.5 py-1 rounded-lg glass-subcard transition-all"
                title="Copy developer object"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Terminal Code Body */}
            <div className="p-4 sm:p-5 font-mono text-xs leading-relaxed overflow-x-auto bg-[#070914]/90">
              <div className="text-purple-400 font-semibold mb-1">
                // Siddharth Jain Profile Object
              </div>
              <pre className="text-slate-300">
                <code>
                  <span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = &#123;{'\n'}
                  {'  '}<span className="text-slate-400">name:</span> <span className="text-emerald-300">"{personalInfo.name}"</span>,{'\n'}
                  {'  '}<span className="text-slate-400">role:</span> <span className="text-emerald-300">"Front-End Developer"</span>,{'\n'}
                  {'  '}<span className="text-slate-400">location:</span> <span className="text-emerald-300">"Kota, Rajasthan"</span>,{'\n'}
                  {'  '}<span className="text-slate-400">education:</span> <span className="text-emerald-300">"BCA (2nd Year, RTU)"</span>,{'\n'}
                  {'  '}<span className="text-slate-400">coreStack:</span> [<span className="text-sky-300">"React.js"</span>, <span className="text-sky-300">"Tailwind"</span>, <span className="text-sky-300">"GSAP"</span>],{'\n'}
                  {'  '}<span className="text-slate-400">backendFoundations:</span> [<span className="text-purple-300">"Node"</span>, <span className="text-purple-300">"APIs"</span>, <span className="text-purple-300">"MongoDB"</span>],{'\n'}
                  {'  '}<span className="text-slate-400">passion:</span> <span className="text-amber-300">"Interactive UI & Smooth Motion"</span>{'\n'}
                  &#125;;
                </code>
              </pre>

              {/* Live interactive badge inside terminal */}
              <div className="mt-4 pt-3 border-t border-indigo-500/15 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Ready for interviews</span>
                </div>
                <span className="text-muted">Node v24 • React 18</span>
              </div>
            </div>

            {/* Quick stats mini row */}
            <div className="grid grid-cols-3 border-t border-main glass-subcard divide-x divide-main text-center py-2.5 px-2">
              <div>
                <div className="text-xs font-bold text-primary">5+</div>
                <div className="text-[10px] text-muted">Projects</div>
              </div>
              <div>
                <div className="text-xs font-bold text-purple-400">2nd Year</div>
                <div className="text-[10px] text-muted">BCA (RTU)</div>
              </div>
              <div>
                <div className="text-xs font-bold text-sky-400">GSAP</div>
                <div className="text-[10px] text-muted">Animations</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
