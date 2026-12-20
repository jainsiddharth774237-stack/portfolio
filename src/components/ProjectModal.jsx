import React, { useState, useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  FolderGit2, 
  Copy, 
  Check, 
  Sparkles, 
  Send, 
  MessageCircle, 
  Laptop, 
  CheckCircle2, 
  Edit3, 
  Save 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ProjectModal({ project, onClose }) {
  const [copied, setCopied] = useState(false);
  const [customPath, setCustomPath] = useState('');
  const [isEditingPath, setIsEditingPath] = useState(false);
  const [pathSaved, setPathSaved] = useState(false);

  useEffect(() => {
    if (project) {
      const stored = localStorage.getItem(`sj-project-path-${project.id}`);
      if (stored) {
        setCustomPath(stored);
      } else {
        setCustomPath('');
      }
    }
  }, [project]);

  if (!project) return null;

  const handleSavePath = () => {
    localStorage.setItem(`sj-project-path-${project.id}`, customPath);
    setIsEditingPath(false);
    setPathSaved(true);
    setTimeout(() => setPathSaved(false), 2000);
  };

  const copyPathRequest = () => {
    const text = `Hi Siddharth, I'm reviewing your portfolio and would like to see the code/repository path for "${project.title}".`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Siddharth! I visited your portfolio and I'm interested in viewing the project code/path for: ${project.title}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl rounded-3xl glass-panel p-5 sm:p-6 shadow-2xl z-10 my-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-indigo-500/15">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-pill">
                {project.badge}
              </span>
              <span className="text-xs text-muted">
                {project.category}
              </span>
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-primary">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-purple-400 mt-0.5 font-medium">
              {project.subtitle}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl glass-subcard text-muted hover:text-primary transition-all"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="mt-4 space-y-4 max-h-[65vh] overflow-y-auto pr-1">
          
          {/* Overview */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-2">
              Project Overview
            </h4>
            <p className="text-sm text-secondary leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Deliverables & Highlights */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-2.5">
              Key Architecture & Highlights
            </h4>
            <div className="space-y-2">
              {project.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-secondary">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-2">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg text-xs font-semibold badge-pill"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Project Path & Code Access Section (Addressing User Request) */}
          <div className="p-4 rounded-2xl glass-panel border border-indigo-500/25 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-purple-400" />
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">
                  Project Code & Repository Path
                </h4>
              </div>
              <button
                onClick={() => setIsEditingPath(!isEditingPath)}
                className="text-[11px] text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors font-semibold"
                title="Configure custom path"
              >
                <Edit3 className="w-3 h-3" />
                <span>{isEditingPath ? 'Cancel' : 'Set Local Path'}</span>
              </button>
            </div>

            <p className="text-xs text-muted leading-relaxed">
              {project.pathNote}
            </p>

            {/* Custom Path Input for Siddharth */}
            {isEditingPath ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customPath}
                  onChange={(e) => setCustomPath(e.target.value)}
                  placeholder="e.g. D:/Ai Portfolio/projects/ai-chatbot or github.com/..."
                  className="input-field flex-1 px-3 py-1.5 rounded-xl text-xs font-mono"
                />
                <button
                  onClick={handleSavePath}
                  className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-bold text-white flex items-center gap-1"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save</span>
                </button>
              </div>
            ) : customPath ? (
              <div className="p-2.5 rounded-xl border border-main font-mono text-xs text-purple-400 flex items-center justify-between glass-subcard">
                <span className="truncate">{customPath}</span>
                <span className="text-[10px] text-emerald-400 ml-2 shrink-0 font-bold">Configured</span>
              </div>
            ) : null}

            {pathSaved && (
              <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
                <Check className="w-3 h-3" /> Path saved successfully!
              </div>
            )}

            {/* Direct Connect Options */}
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/918209755480?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-600/30 transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Ask on WhatsApp</span>
              </a>

              <a
                href={`mailto:${personalInfo.email}?subject=Project Path Request: ${project.title}&body=Hi Siddharth, please provide the path or repository link for ${project.title}.`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600/20 text-indigo-400 border border-indigo-500/40 hover:bg-indigo-600/30 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Request via Email</span>
              </a>

              <button
                onClick={copyPathRequest}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold glass-subcard text-secondary hover:text-primary transition-all ml-auto"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Message'}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="mt-4 pt-3 border-t border-main flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-secondary hover:text-primary glass-subcard hover:border-purple-500/40 transition-all"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
