import React, { useState, useEffect, useRef } from 'react';
import { skillCategories } from '../data/portfolioData';
import { 
  Sparkles, 
  Code2, 
  Layers, 
  Palette, 
  Server, 
  Check, 
  Wand2, 
  Flame, 
  Cpu, 
  FileCode, 
  Atom, 
  Smartphone, 
  Zap, 
  Figma, 
  PenTool, 
  MonitorCheck, 
  Network, 
  Database,
  Layout,
  Paintbrush
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Helper to render icon based on name
const getSkillIcon = (iconName) => {
  const props = { className: "w-5 h-5 text-purple-400 group-hover:text-purple-300 transition-colors" };
  switch (iconName) {
    case 'Atom': return <Atom {...props} className="w-5 h-5 text-cyan-400" />;
    case 'FileCode': return <FileCode {...props} className="w-5 h-5 text-amber-400" />;
    case 'Palette': return <Palette {...props} className="w-5 h-5 text-sky-400" />;
    case 'Code2': return <Code2 {...props} className="w-5 h-5 text-indigo-400" />;
    case 'Paintbrush': return <Paintbrush {...props} className="w-5 h-5 text-blue-400" />;
    case 'Wand2': return <Wand2 {...props} className="w-5 h-5 text-purple-400 animate-pulse" />;
    case 'Layers': return <Layers {...props} className="w-5 h-5 text-emerald-400" />;
    case 'Smartphone': return <Smartphone {...props} className="w-5 h-5 text-pink-400" />;
    case 'Zap': return <Zap {...props} className="w-5 h-5 text-yellow-400" />;
    case 'Figma': return <Figma {...props} className="w-5 h-5 text-rose-400" />;
    case 'PenTool': return <PenTool {...props} className="w-5 h-5 text-violet-400" />;
    case 'MonitorCheck': return <MonitorCheck {...props} className="w-5 h-5 text-teal-400" />;
    case 'Network': return <Network {...props} className="w-5 h-5 text-sky-400" />;
    case 'Cpu': return <Cpu {...props} className="w-5 h-5 text-indigo-400" />;
    case 'Database': return <Database {...props} className="w-5 h-5 text-emerald-400" />;
    default: return <Sparkles {...props} />;
  }
};

export default function Skills() {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skill-card', 
        { opacity: 0, y: 15, scale: 0.98 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          stagger: 0.04, 
          duration: 0.35, 
          ease: 'power2.out',
          clearProps: 'all'
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeTab]);

  const categories = ['All', ...skillCategories.map(c => c.category)];

  const filteredCategories = activeTab === 'All' 
    ? skillCategories 
    : skillCategories.filter(c => c.category === activeTab);

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold mb-2.5">
              <Cpu className="w-3.5 h-3.5 text-purple-400" />
              <span>Technical Capabilities</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">
              Skills & <span className="text-gradient-purple-blue">Modern Toolset</span>
            </h2>
            <p className="mt-2.5 text-muted text-sm sm:text-base">
              Proficiencies across front-end engineering, interactive UI motion, design systems, and backend foundations.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="mt-5 -mx-4 sm:mx-0 overflow-x-auto no-scrollbar py-2">
            <div className="flex items-center flex-nowrap gap-2 w-fit mx-auto px-4 sm:px-1">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${
                    activeTab === category
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-glow-purple scale-105'
                      : 'glass-subcard text-secondary hover:text-primary hover:border-purple-500/40'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="space-y-7">
          {filteredCategories.map((cat, idx) => (
            <div key={idx} className="space-y-4">
              <div className="flex items-center justify-between border-b border-main pb-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                  <h3 className="font-heading font-bold text-base sm:text-lg text-primary">
                    {cat.category}
                  </h3>
                </div>
                <span className="text-xs text-muted hidden sm:inline-block">
                  {cat.description}
                </span>
              </div>

              {/* Skill Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="skill-card group glass-panel p-4 rounded-2xl border-main hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between">
                      <div className="p-2.5 rounded-xl icon-box group-hover:scale-110 transition-all">
                        {getSkillIcon(skill.icon)}
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full badge-pill">
                        {skill.tag}
                      </span>
                    </div>

                    <div className="mt-3">
                      <h4 className="font-heading text-sm font-bold text-primary group-hover:text-purple-400 transition-colors">
                        {skill.name}
                      </h4>
                      <p className="text-xs text-muted mt-0.5">
                        {skill.level}
                      </p>
                    </div>

                    {/* Subtle bottom indicator */}
                    <div className="mt-3 w-full glass-subcard rounded-full h-1.5 overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full w-4/5 group-hover:w-full transition-all duration-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GSAP & Modern Animation Spotlight Card */}
        <div className="mt-8 spotlight-card p-5 sm:p-6 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-xs font-semibold">
                <Wand2 className="w-3.5 h-3.5" />
                <span>Specialized In GSAP Motion</span>
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-primary">
                Fluid Animations That Elevate User Experience
              </h3>
              <p className="text-xs sm:text-sm text-secondary leading-relaxed max-w-2xl">
                I leverage GreenSock (GSAP) timelines, ScrollTrigger, and stagger animations to transform standard layouts into captivating, responsive digital stories without sacrificing performance or accessibility.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-start md:justify-end">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-glow-purple transition-all"
              >
                <span>See Animated Projects</span>
                <Sparkles className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
