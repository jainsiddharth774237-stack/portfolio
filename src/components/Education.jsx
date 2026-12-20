import React, { useEffect, useRef } from 'react';
import { educationHistory, trainingHistory } from '../data/portfolioData';
import { 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle, 
  BookOpen, 
  Sparkles, 
  Clock 
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.edu-timeline-item', 
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.15,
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

  return (
    <section 
      id="education" 
      ref={sectionRef}
      className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-main"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold mb-2.5">
            <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
            <span>Academic & Professional Journey</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">
            Education & <span className="text-gradient-purple-blue">Professional Training</span>
          </h2>
          <p className="mt-2.5 text-muted text-sm sm:text-base">
            Formal computer science education and practical hands-on web development specialization.
          </p>
        </div>

        {/* Two-Column Grid: Formal Education & Professional Training */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
          
          {/* Column 1: Formal Education Timeline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-2.5 border-b border-main">
              <div className="p-2.5 rounded-xl icon-box text-purple-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-primary">
                  Academic Education
                </h3>
                <p className="text-xs text-muted">Core University & Board Degree</p>
              </div>
            </div>

            <div className="relative space-y-5 md:pl-6 md:border-l-2 md:border-indigo-500/30 md:ml-3">
              {educationHistory.map((edu, idx) => (
                <div key={idx} className="edu-timeline-item relative group">
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-page border-2 border-purple-500 group-hover:scale-125 transition-transform shadow-glow-purple" />
                  
                  <div className="glass-panel p-5 rounded-2xl border-main hover:border-purple-500/50 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full badge-pill">
                        {edu.highlight}
                      </span>
                      <span className="text-xs text-muted flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-purple-400" />
                        {edu.duration}
                      </span>
                    </div>

                    <h4 className="font-heading text-base font-bold text-primary">
                      {edu.degree}
                    </h4>

                    <div className="text-xs font-semibold text-purple-400 mt-0.5">
                      {edu.institution}
                    </div>

                    {edu.affiliation && (
                      <p className="text-[11px] text-muted mt-0.5">
                        {edu.affiliation}
                      </p>
                    )}

                    <p className="text-xs text-secondary mt-3 leading-relaxed">
                      {edu.description}
                    </p>

                    <div className="mt-3 pt-3 border-t border-main flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{edu.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Professional Training & Specialization */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-2.5 border-b border-main">
              <div className="p-2.5 rounded-xl icon-box text-purple-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-primary">
                  Professional Training
                </h3>
                <p className="text-xs text-muted">Applied Industry Specialization</p>
              </div>
            </div>

            <div className="relative space-y-5 md:pl-6 md:border-l-2 md:border-purple-500/30 md:ml-3">
              {trainingHistory.map((train, idx) => (
                <div key={idx} className="edu-timeline-item relative group">
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-page border-2 border-sky-400 group-hover:scale-125 transition-transform shadow-glow-blue" />
                  
                  <div className="glass-panel p-5 rounded-2xl border-main hover:border-sky-400/50 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full badge-pill">
                        {train.period}
                      </span>
                      <span className="text-xs text-muted flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-sky-400" />
                        {train.location}
                      </span>
                    </div>

                    <h4 className="font-heading text-base font-bold text-primary">
                      {train.title}
                    </h4>

                    <div className="text-xs font-semibold text-sky-400 mt-0.5">
                      {train.provider}
                    </div>

                    <p className="text-xs text-secondary mt-3 leading-relaxed">
                      {train.description}
                    </p>

                    {/* Skills Covered Pills */}
                    <div className="mt-4">
                      <div className="text-[11px] font-semibold text-muted mb-2">Key Competencies Covered:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {train.skillsCovered.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded-md text-[10px] font-medium glass-chip"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="mt-4 pt-3 border-t border-main flex items-center gap-2 text-xs text-amber-400 font-semibold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{train.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continuous Learning Callout */}
            <div className="glass-panel p-5 rounded-2xl border-main flex items-start gap-3.5">
              <div className="p-2 rounded-xl icon-box text-purple-400 shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-xs leading-relaxed text-secondary">
                <span className="font-bold text-primary block mb-1">Committed to Continuous Learning</span>
                Currently deepening expertise in fullstack web architecture, AI Vibe Coding workflows, and advanced animation sequencing.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
