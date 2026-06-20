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
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Modal Content Wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full max-w-3xl glass-modal rounded-3xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
          >
            {/* Modal Header */}
            <div className="p-6 md:p-8 border-b border-purple-100/50 dark:border-purple-950/20 flex justify-between items-start gap-4">
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-50 dark:bg-indigo-950/20 px-3 py-1 rounded-full">
                  Career Roadmap
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-2 tracking-tight">
                  {career.career}
                </h2>
                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mt-2 text-sm font-semibold">
                  <IndianRupee className="w-4 h-4 text-emerald-500" />
                  <span>Est. Average Salary: {career.salary_range}</span>
                </div>
              </div>
              
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-950/30 transition-all duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-8">
              
              {/* Section 1: Required Skills */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <CheckSquare className="w-5 h-5" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Required Skills</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {career.skills.map(skill => {
                    const isMatched = userSkills.includes(skill);
                    return (
                      <span
                        key={`modal-skill-${skill}`}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                          isMatched
                            ? "bg-emerald-500/10 border-emerald-300/30 dark:border-emerald-950/40 text-emerald-700 dark:text-emerald-400"
                            : "bg-purple-50/50 dark:bg-purple-950/10 border-purple-100/30 dark:border-purple-950/30 text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {skill} {isMatched ? '✓' : ''}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Section 2: Learning Path Steps */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <BookOpen className="w-5 h-5" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Learning Path</h4>
                </div>
                
                <div className="relative border-l border-indigo-100 dark:border-indigo-950/40 pl-6 ml-3 space-y-6">
                  {career.roadmap.map((step, index) => (
                    <div key={`step-${index}`} className="relative">
                      {/* Step Circle Pin */}
                      <span className="absolute -left-[31px] top-1 flex items-center justify-center w-5 h-5 rounded-full bg-indigo-600 text-white font-extrabold text-[9px] shadow-md shadow-indigo-500/30">
                        {index + 1}
                      </span>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 3: Recommended Projects */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <Terminal className="w-5 h-5" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Recommended Projects</h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {career.recommendedProjects.map((project, idx) => (
                    <div
                      key={`project-${idx}`}
                      className="p-4 rounded-2xl border border-purple-100/30 dark:border-purple-950/20 bg-purple-50/20 dark:bg-purple-950/5 text-slate-700 dark:text-slate-350 flex flex-col justify-between"
                    >
                      <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                        Project 0{idx + 1}
                      </span>
                      <p className="text-xs font-semibold leading-relaxed mt-2 text-slate-700 dark:text-slate-300">
                        {project}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 4: Growth Opportunities */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-500/5 to-purple-500/5 dark:from-indigo-400/5 dark:to-purple-400/5 border border-indigo-100/40 dark:border-indigo-950/30 space-y-2">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <TrendingUp className="w-5 h-5" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Career Growth & Opportunities</h4>
                </div>
                <p className="text-sm leading-relaxed text-slate-650 dark:text-slate-400">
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
