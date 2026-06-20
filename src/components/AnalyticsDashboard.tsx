import React from 'react';
import { Award, Briefcase, CheckCircle2, ShieldAlert, Sparkles, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import type { RecommendationAnalytics } from '../utils/recommendation';

interface AnalyticsDashboardProps {
  analytics: RecommendationAnalytics;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ analytics }) => {
  const { totalSkillsSelected, bestMatchScore, recommendedCount, confidence } = analytics;

  // Confidence styling config
  const confidenceConfig = {
    High: {
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50/50 dark:bg-emerald-950/20",
      border: "border-emerald-200/50 dark:border-emerald-900/30",
      icon: CheckCircle2,
      desc: "Excellent matching profile"
    },
    Medium: {
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-50/50 dark:bg-amber-950/20",
      border: "border-amber-200/50 dark:border-amber-900/30",
      icon: Zap,
      desc: "Good overlap, try adding more skills"
    },
    Low: {
      color: "text-rose-600 dark:text-rose-400",
      bg: "bg-rose-50/50 dark:bg-rose-950/20",
      border: "border-rose-200/50 dark:border-rose-900/30",
      icon: ShieldAlert,
      desc: "Select more matching skills"
    },
    "Insufficient Data": {
      color: "text-slate-400 dark:text-slate-500",
      bg: "bg-slate-50/50 dark:bg-slate-950/10",
      border: "border-slate-200/40 dark:border-slate-800/30",
      icon: ShieldAlert,
      desc: "No skills selected yet"
    }
  }[confidence];

  const ConfidenceIcon = confidenceConfig.icon;

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {/* Card 1: Total Skills Selected */}
      <motion.div
        variants={cardVariants}
        className="glass-card p-5 rounded-2xl flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Skills Profile
          </span>
          <div className="p-2 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/20 text-indigo-600 dark:text-indigo-400">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
            {totalSkillsSelected}
          </span>
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500 block mt-1">
            Active skills selected
          </span>
        </div>
      </motion.div>

      {/* Card 2: Best Match Score */}
      <motion.div
        variants={cardVariants}
        className="glass-card p-5 rounded-2xl flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Best Match Score
          </span>
          <div className="p-2 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100/50 dark:border-purple-900/20 text-purple-600 dark:text-purple-400">
            <Award className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
            {bestMatchScore}%
          </span>
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500 block mt-1">
            Highest recommendations weight
          </span>
        </div>
      </motion.div>

      {/* Card 3: Recommended Careers Count */}
      <motion.div
        variants={cardVariants}
        className="glass-card p-5 rounded-2xl flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Recommendations
          </span>
          <div className="p-2 rounded-xl bg-pink-50/50 dark:bg-pink-950/20 border border-pink-100/50 dark:border-pink-900/20 text-pink-600 dark:text-pink-400">
            <Briefcase className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
            {recommendedCount}
          </span>
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500 block mt-1">
            Viable pathways matched
          </span>
        </div>
      </motion.div>

      {/* Card 4: Recommendation Confidence */}
      <motion.div
        variants={cardVariants}
        className="glass-card p-5 rounded-2xl flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Confidence
          </span>
          <div className={`p-2 rounded-xl border ${confidenceConfig.border} ${confidenceConfig.bg} ${confidenceConfig.color}`}>
            <ConfidenceIcon className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <span className={`text-2xl font-extrabold ${confidenceConfig.color}`}>
            {confidence}
          </span>
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500 block mt-2">
            {confidenceConfig.desc}
          </span>
        </div>
      </motion.div>
    </div>
  );
};
