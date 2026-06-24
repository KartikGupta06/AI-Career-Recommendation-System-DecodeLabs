import React from 'react';
import { ChevronRight, Brain, Database, Crosshair, BarChart3, Code, Globe, Layout, Server, Shield, Smartphone, Palette, Cloud, Infinity, Puzzle } from 'lucide-react';
import type { Career } from '../data/careers';

interface CareerCardProps {
  index: number;
  career: Career;
  matchScore: number;
  userSkills: string[];
  onViewRoadmap: () => void;
}

// Maps career names to premium icons and color schemes matching the reference dashboard
const getCareerStyles = (careerName: string) => {
  const iconClass = "w-4 h-4";
  
  switch (careerName) {
    case "Machine Learning Engineer":
      return {
        icon: <Brain className={`${iconClass} text-emerald-400`} />,
        bg: "bg-emerald-500/10 border border-emerald-500/20"
      };
    case "Data Scientist":
      return {
        icon: <Database className={`${iconClass} text-blue-400`} />,
        bg: "bg-blue-500/10 border border-blue-500/20"
      };
    case "AI Engineer":
      return {
        icon: <Crosshair className={`${iconClass} text-purple-400`} />,
        bg: "bg-purple-500/10 border border-purple-500/20"
      };
    case "Data Analyst":
      return {
        icon: <BarChart3 className={`${iconClass} text-amber-400`} />,
        bg: "bg-amber-500/10 border border-amber-500/20"
      };
    case "Software Engineer":
      return {
        icon: <Code className={`${iconClass} text-teal-450`} />,
        bg: "bg-teal-500/10 border border-teal-500/20"
      };
    case "Cloud Engineer":
      return {
        icon: <Cloud className={`${iconClass} text-amber-400`} />,
        bg: "bg-amber-500/10 border border-amber-500/20"
      };
    case "DevOps Engineer":
      return {
        icon: <Infinity className={`${iconClass} text-emerald-400`} />,
        bg: "bg-emerald-500/10 border border-emerald-500/20"
      };
    case "Full Stack Developer":
      return {
        icon: <Globe className={`${iconClass} text-indigo-400`} />,
        bg: "bg-indigo-500/10 border border-indigo-500/20"
      };
    case "Frontend Developer":
      return {
        icon: <Layout className={`${iconClass} text-emerald-450`} />,
        bg: "bg-emerald-500/10 border border-emerald-500/20"
      };
    case "Backend Developer":
      return {
        icon: <Server className={`${iconClass} text-blue-400`} />,
        bg: "bg-blue-500/10 border border-blue-500/20"
      };
    case "Cybersecurity Analyst":
    case "Security Engineer":
      return {
        icon: <Shield className={`${iconClass} text-rose-450`} />,
        bg: "bg-rose-500/10 border border-rose-500/20"
      };
    case "Mobile App Developer":
      return {
        icon: <Smartphone className={`${iconClass} text-blue-450`} />,
        bg: "bg-blue-500/10 border border-blue-500/20"
      };
    case "UI/UX Designer":
      return {
        icon: <Palette className={`${iconClass} text-pink-400`} />,
        bg: "bg-pink-500/10 border border-pink-500/20"
      };
    default:
      return {
        icon: <Puzzle className={`${iconClass} text-slate-450`} />,
        bg: "bg-slate-500/10 border border-slate-500/20"
      };
  }
};

// Format salary ranges from "₹8-25 LPA" format
const formatSalaryLPA = (range: string) => {
  // Convert "₹8-25 LPA" or "₹8-25LPA" to "₹8 - 25 LPA" for spacing
  return range.replace(/(\d+)\s*-\s*(\d+)/, '$1 - $2');
};

export const CareerCard: React.FC<CareerCardProps> = ({
  index,
  career,
  matchScore,
  onViewRoadmap
}) => {
  const styles = getCareerStyles(career.career);

  return (
    <div
      onClick={onViewRoadmap}
      className="flex items-center justify-between p-3.5 rounded-xl border border-purple-950/20 bg-[#0d0a28]/40 hover:border-purple-500/30 hover:bg-[#110e35]/50 transition-all duration-300 group cursor-pointer"
    >
      {/* Index Number & Icon & Info */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {/* Index number */}
        <span className="text-xs font-semibold text-slate-500/80 w-4 text-center">
          {index}
        </span>

        {/* Squircle career badge */}
        <div className={`p-2 rounded-xl flex-shrink-0 ${styles.bg}`}>
          {styles.icon}
        </div>

        {/* Title, percentage & progress bar */}
        <div className="flex-1 min-w-0 pr-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-bold text-slate-100 group-hover:text-white truncate">
              {career.career}
            </span>
            <span className="text-[10px] font-bold text-emerald-400 flex-shrink-0">
              {matchScore}% Match
            </span>
          </div>

          {/* Mini progress bar */}
          <div className="w-full bg-[#16123c] h-1.5 rounded-full mt-1.5 overflow-hidden">
            <div
              style={{ width: `${matchScore}%` }}
              className="h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-500 rounded-full transition-all duration-500"
            />
          </div>
        </div>
      </div>

      {/* Salary & Chevron */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="text-xs font-bold text-slate-400/90 whitespace-nowrap">
          {formatSalaryLPA(career.salary_range)}
        </span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
      </div>
    </div>
  );
};
