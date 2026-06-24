import React, { useState, useMemo } from 'react';
import { Search, X, Check, Brain, Database, Coffee, Cpu, BarChart3, PieChart, Binary, Bot, Globe, Layout, Server, Atom, Hexagon, Smartphone, Infinity, Settings, Shield, Palette, Cloud, Network, GitFork, Puzzle, ListCollapse } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AVAILABLE_SKILLS } from '../data/careers';
import type { SkillType } from '../data/careers';

interface SkillSelectorProps {
  selectedSkills: string[];
  onChange: (skills: string[]) => void;
}

// Map the categories to exactly what is shown in the screenshot:
// "All", "Languages & Core", "AI & Data Science", "Cloud & DevOps", "Design & Others"
const SKILL_CATEGORIES: { name: string; skills: SkillType[] }[] = [
  {
    name: "Languages & Core",
    skills: ["Python", "Java", "C++", "SQL", "Algorithms", "Problem Solving"]
  },
  {
    name: "AI & Data Science",
    skills: ["Machine Learning", "Deep Learning", "Artificial Intelligence", "Statistics", "Data Analysis", "Data Visualization"]
  },
  {
    name: "Cloud & DevOps",
    skills: ["Cloud Computing", "AWS", "Azure", "DevOps", "Networking", "Automation"]
  },
  {
    name: "Design & Others",
    skills: ["UI/UX Design", "Cybersecurity", "Web Development", "Frontend Development", "Backend Development", "Mobile Development", "Flutter"]
  }
];

// Helper to return beautiful custom SVGs or styled Lucide icons matching the mockup
const getSkillIcon = (skill: string) => {
  const iconClass = "w-4 h-4 flex-shrink-0";
  switch (skill) {
    case "Python":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11.22 6.35C11.22 5.75 11.75 5.25 12.35 5.25C12.95 5.25 13.48 5.75 13.48 6.35C13.48 6.95 12.95 7.48 12.35 7.48C11.75 7.48 11.22 6.95 11.22 6.35ZM12.35 18.75C10.15 18.75 8.35 16.95 8.35 14.75H9.85C9.85 16.15 10.95 17.25 12.35 17.25C13.75 17.25 14.85 16.15 14.85 14.75C14.85 13.35 13.75 12.25 12.35 12.25H11.6V10.75H12.35C13.75 10.75 14.85 9.65 14.85 8.25C14.85 6.85 13.75 5.75 12.35 5.75C10.95 5.75 9.85 6.85 9.85 8.25H8.35C8.35 6.05 10.15 4.25 12.35 4.25C14.55 4.25 16.35 6.05 16.35 8.25C16.35 9.82 15.42 11.15 14.1 11.75C15.42 12.35 16.35 13.68 16.35 15.25C16.35 17.45 14.55 19.25 12.35 19.25Z" fill="#38BDF8"/>
        </svg>
      );
    case "Java":
      return <Coffee className={`${iconClass} text-[#e76f51]`} />;
    case "C++":
      return <Cpu className={`${iconClass} text-[#00599C]`} />;
    case "SQL":
      return <Database className={`${iconClass} text-[#3a86c8]`} />;
    case "Algorithms":
      return <GitFork className={`${iconClass} text-[#a855f7]`} />;
    case "Problem Solving":
      return <Puzzle className={`${iconClass} text-[#f59e0b]`} />;
    case "Machine Learning":
      return <Brain className={`${iconClass} text-[#a855f7]`} />;
    case "Deep Learning":
      return <Cpu className={`${iconClass} text-[#ec4899]`} />;
    case "Artificial Intelligence":
      return <Bot className={`${iconClass} text-[#3b82f6]`} />;
    case "Statistics":
      return <Binary className={`${iconClass} text-[#10b981]`} />;
    case "Data Analysis":
      return <BarChart3 className={`${iconClass} text-[#6366f1]`} />;
    case "Data Visualization":
      return <PieChart className={`${iconClass} text-[#06b6d4]`} />;
    case "Cloud Computing":
      return <Cloud className={`${iconClass} text-[#f59e0b]`} />;
    case "AWS":
      return <Cloud className={`${iconClass} text-[#ff9900]`} />;
    case "Azure":
      return <Cloud className={`${iconClass} text-[#0078d4]`} />;
    case "DevOps":
      return <Infinity className={`${iconClass} text-[#10b981]`} />;
    case "Networking":
      return <Network className={`${iconClass} text-[#3b82f6]`} />;
    case "Automation":
      return <Settings className={`${iconClass} text-[#ec4899]`} />;
    case "UI/UX Design":
      return <Palette className={`${iconClass} text-[#ec4899]`} />;
    case "Cybersecurity":
      return <Shield className={`${iconClass} text-[#ef4444]`} />;
    case "Web Development":
      return <Globe className={`${iconClass} text-[#3b82f6]`} />;
    case "Frontend Development":
      return <Layout className={`${iconClass} text-[#10b981]`} />;
    case "Backend Development":
      return <Server className={`${iconClass} text-[#6366f1]`} />;
    case "React":
      return <Atom className={`${iconClass} text-[#14b8a6]`} />;
    case "Node.js":
      return <Hexagon className={`${iconClass} text-[#22c55e]`} />;
    case "Mobile Development":
      return <Smartphone className={`${iconClass} text-[#3b82f6]`} />;
    case "Flutter":
      return <Smartphone className={`${iconClass} text-[#02569B]`} />;
    default:
      return <Settings className={`${iconClass} text-slate-400`} />;
  }
};

export const SkillSelector: React.FC<SkillSelectorProps> = ({ selectedSkills, onChange }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = useMemo(() => {
    return ["All", ...SKILL_CATEGORIES.map(c => c.name)];
  }, []);

  const filteredSkills = useMemo(() => {
    let list: SkillType[] = [];
    
    if (activeCategory === "All") {
      list = [...AVAILABLE_SKILLS];
    } else {
      const cat = SKILL_CATEGORIES.find(c => c.name === activeCategory);
      if (cat) {
        list = [...cat.skills];
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(skill => skill.toLowerCase().includes(q));
    }

    return list;
  }, [activeCategory, searchQuery]);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      onChange(selectedSkills.filter(s => s !== skill));
    } else {
      onChange([...selectedSkills, skill]);
    }
  };

  const clearAll = () => {
    onChange([]);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Search Input */}
      <div className="relative w-full">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400/80" />
        <input
          type="text"
          placeholder="Search skills (e.g. Python, React, Data Analysis...)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-10 py-2.5 glass-input bg-[#0c0828]/50 border-purple-500/25 text-sm placeholder-purple-300/40 text-slate-200"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-300/50 hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
              activeCategory === cat
                ? "bg-[#6366f1] text-white shadow-md shadow-indigo-500/20"
                : "border border-purple-950/20 bg-purple-950/5 text-purple-300/60 hover:bg-purple-950/15 hover:text-purple-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Available Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-2">
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => {
            const isSelected = selectedSkills.includes(skill);
            return (
              <motion.button
                layout
                key={skill}
                onClick={() => toggleSkill(skill)}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.1 }}
                className={`flex items-center gap-2 px-3 py-3 rounded-xl border text-xs font-semibold transition-all duration-200 relative overflow-hidden h-11 text-left ${
                  isSelected
                    ? "border-indigo-500 bg-indigo-500/10 text-indigo-200 shadow-md shadow-indigo-500/5"
                    : "border-purple-950/30 bg-purple-950/10 text-purple-200/70 hover:border-purple-500/30 hover:bg-purple-950/25"
                }`}
              >
                {/* Skill Icon */}
                {getSkillIcon(skill)}
                
                <span className="truncate pr-4">{skill}</span>

                {/* Selected Indicator */}
                {isSelected && (
                  <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-[#6366f1] flex items-center justify-center shadow-sm">
                    <Check className="w-2.5 h-2.5 text-white" />
                  </span>
                )}
              </motion.button>
            );
          })}
        </AnimatePresence>

        {filteredSkills.length === 0 && (
          <div className="col-span-full py-8 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
            <Brain className="w-8 h-8 opacity-30 text-purple-400 animate-pulse" />
            <p className="text-xs font-medium">No matching skills found.</p>
          </div>
        )}
      </div>

      {/* Skills Selected Summary */}
      <div className="flex flex-col gap-2 mt-2 pt-3 border-t border-purple-950/30">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
            <ListCollapse className="w-3.5 h-3.5 text-indigo-400" />
            Skills Selected
          </span>
          {selectedSkills.length > 0 && (
            <button
              onClick={clearAll}
              className="text-xs font-semibold text-rose-500 hover:text-rose-400 transition-colors"
            >
              Clear All
            </button>
          )}
        </div>
        
        {selectedSkills.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
            <AnimatePresence>
              {selectedSkills.map((skill) => (
                <motion.span
                  key={`chip-${skill}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-1 pl-2.5 pr-1.5 py-0.5 rounded-full text-xs font-semibold bg-[#2a1b5c]/40 border border-purple-500/20 text-purple-200"
                >
                  {skill}
                  <button
                    onClick={() => toggleSkill(skill)}
                    className="p-0.5 rounded-full hover:bg-purple-900/40 text-purple-400 hover:text-purple-200 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <span className="text-xs text-slate-500 italic mt-0.5">Select your skills to analyze match scores...</span>
        )}
      </div>
    </div>
  );
};
