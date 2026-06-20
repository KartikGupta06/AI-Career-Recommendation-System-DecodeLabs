import React, { useState, useMemo } from 'react';
import { Search, X, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AVAILABLE_SKILLS } from '../data/careers';
import type { SkillType } from '../data/careers';

interface SkillSelectorProps {
  selectedSkills: string[];
  onChange: (skills: string[]) => void;
}

// Group skills for a structured representation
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
    name: "Web & Mobile Development",
    skills: ["Web Development", "Frontend Development", "Backend Development", "React", "Node.js", "Mobile Development", "Flutter"]
  },
  {
    name: "Cloud & Operations",
    skills: ["Cloud Computing", "AWS", "Azure", "DevOps", "Networking", "Automation"]
  },
  {
    name: "Cybersecurity & Design",
    skills: ["Cybersecurity", "UI/UX Design"]
  }
];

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
    <div className="w-full flex flex-col gap-6">
      {/* Search and Action Row */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Search skills (e.g. Python, React...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 glass-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {selectedSkills.length > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={clearAll}
            className="w-full md:w-auto px-4 py-2 rounded-xl text-sm font-medium text-pink-600 dark:text-pink-400 border border-pink-100 dark:border-pink-950/30 bg-pink-50/30 dark:bg-pink-950/10 hover:bg-pink-50 dark:hover:bg-pink-950/20 active:scale-95 transition-all duration-200"
          >
            Clear Selected ({selectedSkills.length})
          </motion.button>
        )}
      </div>

      {/* Categories Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
              activeCategory === cat
                ? "bg-indigo-600 dark:bg-indigo-500 text-white shadow-md shadow-indigo-500/20"
                : "border border-purple-100/40 dark:border-purple-950/30 bg-purple-50/20 dark:bg-purple-950/5 text-slate-600 dark:text-slate-400 hover:bg-purple-50/50 dark:hover:bg-purple-950/15"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Available Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => {
            const isSelected = selectedSkills.includes(skill);
            return (
              <motion.button
                layout
                key={skill}
                onClick={() => toggleSkill(skill)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className={`flex items-center justify-center text-center px-4 py-5 rounded-xl border text-sm font-medium transition-all duration-200 relative overflow-hidden group h-full min-h-[68px] ${
                  isSelected
                    ? "border-indigo-500 dark:border-indigo-400 bg-indigo-50/30 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-300 shadow-md shadow-indigo-500/5"
                    : "border-purple-100/40 dark:border-purple-950/10 bg-white/40 dark:bg-brand-dark/20 text-slate-700 dark:text-slate-300 hover:border-indigo-300 dark:hover:border-indigo-900/60 hover:bg-white dark:hover:bg-brand-dark/40"
                }`}
              >
                <span className="break-words whitespace-normal w-full px-1">{skill}</span>
                {isSelected ? (
                  <Check className="absolute top-2 right-2 w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                ) : (
                  <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-hover:bg-indigo-400 transition-colors flex-shrink-0" />
                )}
              </motion.button>
            );
          })}
        </AnimatePresence>

        {filteredSkills.length === 0 && (
          <div className="col-span-full py-8 text-center text-slate-400 dark:text-slate-500 flex flex-col items-center justify-center gap-2">
            <Sparkles className="w-8 h-8 opacity-40 text-indigo-500 animate-pulse" />
            <p className="text-sm font-medium">No matching skills found.</p>
          </div>
        )}
      </div>

      {/* Selected Skills Summary Chips */}
      {selectedSkills.length > 0 && (
        <div className="flex flex-col gap-2.5 mt-2 border-t border-purple-100/40 dark:border-purple-950/10 pt-4">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Selected Skills ({selectedSkills.length})
          </span>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {selectedSkills.map((skill) => (
                <motion.span
                  key={`chip-${skill}`}
                  initial={{ opacity: 0, y: 5, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-400/15 dark:to-purple-400/15 border border-indigo-200/50 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-300"
                >
                  {skill}
                  <button
                    onClick={() => toggleSkill(skill)}
                    className="p-0.5 rounded-full hover:bg-indigo-200/50 dark:hover:bg-indigo-900/50 text-indigo-500 dark:text-indigo-400 hover:text-indigo-700 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
};
