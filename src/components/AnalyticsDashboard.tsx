import React from 'react';
import { GraduationCap, Target, Briefcase, Shield } from 'lucide-react';
import type { RecommendationAnalytics } from '../utils/recommendation';

interface AnalyticsDashboardProps {
  analytics: RecommendationAnalytics;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ analytics }) => {
  const { totalSkillsSelected, bestMatchScore, recommendedCount, confidence } = analytics;

  // Map confidence level to descriptions and subtexts
  const getConfidenceText = (level: string) => {
    switch (level) {
      case 'High':
        return 'Strong skill alignment';
      case 'Medium':
        return 'Moderate skill alignment';
      case 'Low':
        return 'Weak skill alignment';
      default:
        return 'Select more skills';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {/* Card 1: Skills Selected */}
      <div className="glass-card p-5 rounded-2xl flex items-center justify-between relative overflow-hidden">
        <div className="flex items-start gap-4">
          <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <GraduationCap className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400/80 uppercase tracking-wider block">
              Skills Selected
            </span>
            <span className="text-3xl font-extrabold text-white mt-1 block">
              {totalSkillsSelected}
            </span>
            <span className="text-[11px] font-semibold text-slate-500 mt-1.5 block">
              Active skills in your profile
            </span>
          </div>
        </div>
      </div>

      {/* Card 2: Best Match Score */}
      <div className="glass-card p-5 rounded-2xl flex items-center justify-between relative overflow-hidden">
        <div className="flex items-start gap-4 w-full">
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex-shrink-0">
            <Target className="w-5.5 h-5.5" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-bold text-slate-400/80 uppercase tracking-wider block">
              Best Match Score
            </span>
            <span className="text-3xl font-extrabold text-white mt-1 block">
              {bestMatchScore}%
            </span>
            <span className="text-[11px] font-semibold text-slate-500 mt-1.5 block truncate">
              Top career match score
            </span>
          </div>
          {/* Mini Green Sparkline */}
          <div className="flex items-center self-center pr-1 flex-shrink-0">
            <svg className="w-16 h-8 text-emerald-400/70" viewBox="0 0 60 30" fill="none">
              <path 
                d="M2 24C10 24 12 18 20 18C28 18 30 22 40 14C48 6 50 10 58 4" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Card 3: Recommendations Count */}
      <div className="glass-card p-5 rounded-2xl flex items-center justify-between relative overflow-hidden">
        <div className="flex items-start gap-4 w-full">
          <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex-shrink-0">
            <Briefcase className="w-5.5 h-5.5" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-bold text-slate-400/80 uppercase tracking-wider block">
              Recommendations
            </span>
            <span className="text-3xl font-extrabold text-white mt-1 block">
              {recommendedCount}
            </span>
            <span className="text-[11px] font-semibold text-slate-500 mt-1.5 block truncate">
              Careers matched for you
            </span>
          </div>
          {/* Mini Purple Sparkline */}
          <div className="flex items-center self-center pr-1 flex-shrink-0">
            <svg className="w-16 h-8 text-purple-400/70" viewBox="0 0 60 30" fill="none">
              <path 
                d="M2 25C10 25 15 15 22 22C30 30 35 10 45 14C52 18 54 8 58 10" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Card 4: Confidence Level */}
      <div className="glass-card p-5 rounded-2xl flex items-center justify-between relative overflow-hidden">
        <div className="flex items-start gap-4 w-full">
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex-shrink-0">
            <Shield className="w-5.5 h-5.5" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-bold text-slate-400/80 uppercase tracking-wider block">
              Confidence Level
            </span>
            <span className="text-3xl font-extrabold text-white mt-1 block">
              {confidence === 'Insufficient Data' ? 'None' : confidence}
            </span>
            <span className="text-[11px] font-semibold text-slate-500 mt-1.5 block truncate">
              {getConfidenceText(confidence)}
            </span>
          </div>
          {/* Mini Gold Sparkline */}
          <div className="flex items-center self-center pr-1 flex-shrink-0">
            <svg className="w-16 h-8 text-amber-400/70" viewBox="0 0 60 30" fill="none">
              <path 
                d="M2 18C10 18 15 25 22 20C30 15 35 8 45 10C52 12 54 22 58 15" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
