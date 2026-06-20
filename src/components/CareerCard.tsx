import React from 'react';
import { ArrowRight, IndianRupee, Sparkles, CheckCircle2 } from 'lucide-react';
import type { Career } from '../data/careers';
import { motion } from 'framer-motion';

interface CareerCardProps {
  career: Career;
  matchScore: number;
  userSkills: string[];
  onViewRoadmap: () => void;
}

export const CareerCard: React.FC<CareerCardProps> = ({
  career,
  matchScore,
  userSkills,
  onViewRoadmap
}) => {
  const matchedSkills = career.skills.filter(skill => userSkills.includes(skill));
  const missingSkills = career.skills.filter(skill => !userSkills.includes(skill));

  // Determine border and accent based on match score
  const getScoreColor = (score: number) => {
    if (score >= 70) return "from-emerald-500 to-teal-600";
    if (score >= 40) return "from-indigo-500 to-purple-600";
    return "from-amber-500 to-orange-500";
  };

  const getScoreBg = (score: number) => {
    if (score >= 70) return "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30";
    if (score >= 40) return "bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900/30";
    return "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/30";
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="glass-card rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 group"
    >
      {/* Top Background Glow Effect */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all duration-300" />
      
      <div>
        {/* Header: Title and Match Score */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {career.career}
            </h3>
            
            {/* Salary badge */}
            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mt-2 text-sm font-semibold">
              <IndianRupee className="w-4 h-4 text-emerald-500" />
              <span>{career.salary_range}</span>
            </div>
          </div>

          <div className={`px-3 py-1.5 rounded-2xl border text-xs font-bold flex items-center gap-1.5 ${getScoreBg(matchScore)}`}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>Match Score: {matchScore}%</span>
          </div>
        </div>

        {/* Match Score Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-purple-950/20 h-2 rounded-full mt-4 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${matchScore}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`h-full bg-gradient-to-r ${getScoreColor(matchScore)}`}
          />
        </div>

        {/* Description */}
        <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed mt-4">
          {career.description}
        </p>

        {/* Skills display */}
        <div className="mt-5 flex flex-col gap-2">
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-550 uppercase tracking-wider">
            Required Skills
          </span>
          <div className="flex flex-wrap gap-1.5">
            {/* Matched skills */}
            {matchedSkills.map(skill => (
              <span
                key={`matched-${skill}`}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 border border-emerald-300/30 dark:border-emerald-950/50 text-emerald-700 dark:text-emerald-400"
              >
                <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                {skill}
              </span>
            ))}
            
            {/* Missing skills */}
            {missingSkills.map(skill => (
              <span
                key={`missing-${skill}`}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-purple-950/10 border border-dashed border-slate-200 dark:border-purple-950/40 text-slate-450 dark:text-slate-500"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer: View Roadmap Button */}
      <div className="mt-6 pt-4 border-t border-purple-100/30 dark:border-purple-950/10 flex items-center justify-end">
        <button
          onClick={onViewRoadmap}
          className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors group/btn"
        >
          <span>View Roadmap</span>
          <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};
