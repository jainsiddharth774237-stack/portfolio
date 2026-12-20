import React, { useEffect, useRef } from 'react';
import { personalInfo, stats } from '../data/portfolioData';
import { 
  User, 
  Code2, 
  Sparkles, 
  GraduationCap, 
  Layers, 
  Palette, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  BookOpen
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-animate', 
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const strengths = [
    {
      title: "Interactive & Animated UI",
      desc: "Creating micro-interactions and smooth scroll animations using GSAP and modern component patterns.",
      icon: <Sparkles className="w-5 h-5 text-purple-400" />
    },
    {
      title: "Component-Driven Architecture",
      desc: "Writing modular, reusable, and type-safe clean code in React.js paired with utility-first Tailwind CSS.",
      icon: <Layers className="w-5 h-5 text-sky-400" />
    },
    {
      title: "Design Translation (Figma to Code)",
      desc: "Translating wireframes, layouts, and typography from Figma into pixel-perfect responsive web pages.",
      icon: <Palette className="w-5 h-5 text-pink-400" />
    },
    {
      title: "Backend Foundations",
      desc: "Understanding server architecture, handling REST APIs, asynchronous data, and database connections.",
      icon: <Zap className="w-5 h-5 text-emerald-400" />
    }
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-main"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 about-animate">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold mb-2.5">
            <User className="w-3.5 h-3.5" />
            <span>About Siddharth</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">
            Bridging Creative Design & <span className="text-gradient-purple-blue">Front-End Engineering</span>
          </h2>
          <p className="mt-2.5 text-muted text-sm sm:text-base leading-relaxed">
            Eager to bring interactive ideas to life with modern web frameworks and continuous learning.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Narrative & Background */}
          <div className="lg:col-span-7 glass-panel p-5 sm:p-6 rounded-3xl relative overflow-hidden about-animate flex flex-col gap-4">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-3 text-secondary text-sm sm:text-base leading-relaxed relative z-10">
              <div className="flex items-center gap-2.5 text-purple-400 font-bold text-xs uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>Professional Background</span>
              </div>
              
              <p>
                I am a passionate <strong className="text-primary font-semibold">BCA student</strong> currently in my 2nd Year (Semester III) at <strong className="text-primary font-semibold">MIT Kota</strong>, affiliated with Rajasthan Technical University (RTU). My primary focus lies in building intuitive, high-performance web interfaces that feel alive through smooth transitions and delightful animations.
              </p>

              <p>
                My journey into tech is fueled by curiosity: from mastering fundamental building blocks (<strong className="text-primary">HTML5, CSS3, JavaScript</strong>) to developing complete dynamic applications with <strong className="text-primary">React.js</strong>, <strong className="text-primary">Tailwind CSS</strong>, and <strong className="text-primary">GSAP</strong>. I also enjoy prototyping interfaces in <strong className="text-primary">Figma</strong> before coding them with precision.
              </p>

              <p>
                Beyond frontend styling, I have hands-on understanding of <strong className="text-primary">server setups, REST API integrations, and database connectivity</strong>. I recently completed comprehensive professional Web Development training at <strong className="text-primary">Digital MyClass, Kota</strong>, reinforcing real-world development workflows.
              </p>
            </div>

            {/* Quick Highlights checklist */}
            <div className="pt-4 border-t border-main grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
              {[
                "Kota, Rajasthan Native",
                "Pursuing BCA (2nd Year, RTU)",
                "Fluent in React.js & Tailwind",
                "Interactive GSAP Animations",
                "Completed Web Dev Training",
                "Eager to Learn & Contribute"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-muted">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 relative z-10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-glow-purple"
              >
                <span>View Recent Work</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-secondary hover:text-primary glass-subcard hover:border-purple-500/50 transition-all"
              >
                <span>Request Resume / CV</span>
              </a>
            </div>
          </div>

          {/* Right Column: Key Strengths & Stats Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-3 about-animate">
              {stats.map((item, idx) => (
                <div 
                  key={idx}
                  className="glass-panel p-4 rounded-2xl text-center border-main hover:border-purple-500/40 transition-all"
                >
                  <div className="font-heading text-2xl sm:text-3xl font-extrabold text-primary mb-1">
                    <span className="text-gradient-purple-blue">{item.value}</span>
                  </div>
                  <div className="text-xs font-semibold text-secondary">{item.label}</div>
                  <div className="text-[10px] text-purple-400 mt-0.5">{item.highlight}</div>
                </div>
              ))}
            </div>

            {/* Strengths Cards */}
            <div className="space-y-3 about-animate">
              {strengths.map((strength, index) => (
                <div 
                  key={index}
                  className="glass-panel p-4 rounded-2xl flex items-start gap-3.5 border-main hover:border-purple-400/50 transition-all"
                >
                  <div className="p-2.5 rounded-xl icon-box shrink-0">
                    {strength.icon}
                  </div>
                  <div>
                    <h3 className="font-heading text-xs sm:text-sm font-bold text-primary">
                      {strength.title}
                    </h3>
                    <p className="mt-1 text-[11px] sm:text-xs text-muted leading-relaxed">
                      {strength.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
