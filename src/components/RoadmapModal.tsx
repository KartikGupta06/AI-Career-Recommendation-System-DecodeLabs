import React, { useEffect } from 'react';
import { X, BookOpen, Terminal, TrendingUp, CheckSquare, IndianRupee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Career } from '../data/careers';

interface RoadmapModalProps {
  career: Career | null;
  isOpen: boolean;
  onClose: () => void;
  userSkills: string[];
}

export const RoadmapModal: React.FC<RoadmapModalProps> = ({
  career,
  isOpen,
  onClose,
  userSkills
}) => {
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!career) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
          />

          {/* Modal Content Wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-full max-w-2xl glass-modal rounded-3xl overflow-hidden z-10 flex flex-col max-h-[85vh] border border-purple-500/20"
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-purple-950/20 flex justify-between items-start gap-4 bg-[#08051e]/50">
              <div>
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-md">
                  Career Roadmap
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2.5 tracking-tight">
                  {career.career}
                </h2>
                <div className="flex items-center gap-1.5 text-slate-400 mt-2 text-xs font-semibold">
                  <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Est. Average Salary: <strong className="text-white">{career.salary_range}</strong></span>
                </div>
              </div>
              
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-purple-950/30 transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
              
              {/* Section 1: Required Skills */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-indigo-400">
                  <CheckSquare className="w-4 h-4" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Required Skills</h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {career.skills.map(skill => {
                    const isMatched = userSkills.includes(skill);
                    return (
                      <span
                        key={`modal-skill-${skill}`}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${
                          isMatched
                            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
                            : "bg-purple-950/10 border-purple-950/30 text-purple-300/60"
                        }`}
                      >
                        {skill} {isMatched ? '✓' : ''}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Section 2: Learning Path Steps */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-400">
                  <BookOpen className="w-4 h-4" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Learning Path</h4>
                </div>
                
                <div className="relative border-l border-purple-950/30 pl-5 ml-2.5 space-y-4 pt-1">
                  {career.roadmap.map((step, index) => (
                    <div key={`step-${index}`} className="relative">
                      {/* Step Circle Pin */}
                      <span className="absolute -left-[27px] top-0.5 flex items-center justify-center w-4.5 h-4.5 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-extrabold text-[8px] shadow-sm">
                        {index + 1}
                      </span>
                      <p className="text-xs font-semibold text-slate-300 leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 3: Recommended Projects */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-400">
                  <Terminal className="w-4 h-4" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Recommended Projects</h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {career.recommendedProjects.map((project, idx) => (
                    <div
                      key={`project-${idx}`}
                      className="p-3.5 rounded-xl border border-purple-950/30 bg-[#0d092d]/40 text-slate-300 flex flex-col justify-between"
                    >
                      <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-wide block">
                        Project 0{idx + 1}
                      </span>
                      <p className="text-xs font-semibold leading-relaxed mt-2 text-slate-200">
                        {project}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 4: Growth Opportunities */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-500/5 to-purple-500/5 border border-purple-950/30 space-y-2">
                <div className="flex items-center gap-2 text-indigo-400">
                  <TrendingUp className="w-4 h-4" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Career Growth & Opportunities</h4>
                </div>
                <p className="text-xs leading-relaxed text-slate-400">
                  {career.growth}
                </p>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
