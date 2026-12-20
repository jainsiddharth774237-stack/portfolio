import React, { useState, useEffect, useRef } from 'react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { 
  FolderGit2, 
  Sparkles, 
  ExternalLink, 
  ArrowRight, 
  Code2, 
  Layers, 
  CheckCircle2, 
  Bot, 
  FileText, 
  Gift, 
  KeyRound, 
  Boxes 
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const getProjectIcon = (id) => {
  switch (id) {
    case 'ai-chatbot': return <Bot className="w-5 h-5 text-purple-400" />;
    case 'fullstack-notes-app': return <FileText className="w-5 h-5 text-emerald-400" />;
    case 'happybox-clone': return <Gift className="w-5 h-5 text-amber-400" />;
    case 'otp-system': return <KeyRound className="w-5 h-5 text-indigo-400" />;
    default: return <Boxes className="w-5 h-5 text-pink-400" />;
  }
};

export default function Projects() {
  const sectionRef = useRef(null);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const aiFullstackCount = projects.filter((p) => p.category === 'AI & Fullstack').length;
  const frontendCount = projects.filter((p) => p.category === 'Frontend & Clones').length;
  const filters = [
    `All Projects (${projects.length})`,
    `AI & Fullstack (${aiFullstackCount})`,
    `Frontend & Clones (${frontendCount})`
  ];

  const filteredProjects = projects.filter((project) => {
    if (selectedFilter.startsWith('All')) return true;
    if (selectedFilter.includes('AI & Fullstack')) return project.category === 'AI & Fullstack';
    if (selectedFilter.includes('Frontend')) return project.category === 'Frontend & Clones';
    return true;
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.project-card', 
        { opacity: 0, y: 20, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.06,
          duration: 0.4,
          ease: 'power2.out',
          clearProps: 'all'
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedFilter]);

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-main"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold mb-2.5">
            <FolderGit2 className="w-3.5 h-3.5 text-purple-400" />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">
            Crafted with Code & <span className="text-gradient-purple-blue">Motion</span>
          </h2>
          <p className="mt-2.5 text-muted text-sm sm:text-base">
            From multilingual AI chatbots to fullstack applications and precision UI clones.
          </p>

          {/* Filter Pills */}
          <div className="mt-5 grid grid-cols-2 w-fit max-w-full mx-auto gap-2 sm:flex sm:flex-wrap sm:justify-center sm:w-auto">
            {filters.map((filter, idx) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-300 ${
                  idx === 2 ? 'col-span-2 w-full sm:w-auto' : ''
                } ${
                  selectedFilter === filter || (selectedFilter === 'All' && filter.startsWith('All'))
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-glow-purple scale-105'
                    : 'glass-subcard text-secondary hover:text-primary hover:border-purple-500/40'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card group glass-panel rounded-3xl p-5 flex flex-col justify-between border-main hover:border-purple-500/60 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top ambient hover glow */}
              <div className="absolute top-0 right-0 w-44 h-44 bg-purple-600/10 rounded-full blur-2xl group-hover:bg-purple-600/25 transition-all duration-500 pointer-events-none" />

              <div>
                {/* Header row: Icon, Badge & Category */}
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="p-3 rounded-2xl icon-box group-hover:scale-105 transition-all">
                    {getProjectIcon(project.id)}
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full badge-pill">
                    {project.badge}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-heading text-lg sm:text-xl font-bold text-primary group-hover:text-purple-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-purple-400/90 mt-1 mb-3">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-secondary leading-relaxed line-clamp-3 mb-4">
                  {project.description}
                </p>

                {/* Key Bullet Highlights */}
                <div className="space-y-1.5 mb-5">
                  {project.bullets.slice(0, 2).map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2 text-xs text-muted">
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-indigo-500/15 mb-4">
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-lg text-[10px] font-semibold badge-pill"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-glow-purple transition-all duration-300 group-hover:scale-[1.02]"
                  >
                    <span>View Details & Path</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setActiveProject(project)}
                    aria-label="Open project path info"
                    className="p-2.5 rounded-xl glass-subcard hover:border-purple-400 text-secondary hover:text-primary transition-all"
                    title="Code Path & Details"
                  >
                    <FolderGit2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Path Notice Banner */}
        <div className="mt-8 p-4 rounded-2xl glass-panel flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl icon-box text-purple-400">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-primary">
                Need the exact repository or local project path?
              </h4>
              <p className="text-xs text-muted">
                Each project modal provides direct access request buttons, or contact Siddharth directly!
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition-all shrink-0"
          >
            Contact Siddharth
          </a>
        </div>

      </div>

      {/* Project Details & Path Modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
