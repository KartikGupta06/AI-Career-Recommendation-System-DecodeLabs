import { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { SkillSelector } from './components/SkillSelector';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { CareerCard } from './components/CareerCard';
import { RoadmapModal } from './components/RoadmapModal';
import { getRecommendations } from './utils/recommendation';
import { downloadReport } from './utils/reportGenerator';
import type { Career } from './data/careers';
import { Compass, Download, RefreshCw, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Selected skills state
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  // Roadmap modal state
  const [activeRoadmapCareer, setActiveRoadmapCareer] = useState<Career | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Sync theme class to html element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Compute recommendations using useMemo for performance
  const { recommendations, analytics } = useMemo(() => {
    return getRecommendations(selectedSkills);
  }, [selectedSkills]);

  const handleSelectPopularSkill = (skill: string) => {
    if (!selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleViewRoadmap = (career: Career) => {
    setActiveRoadmapCareer(career);
    setIsModalOpen(true);
  };

  const handleDownloadReport = () => {
    downloadReport(selectedSkills, recommendations);
  };

  const handleClearAll = () => {
    setSelectedSkills([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbfe] dark:bg-[#030014] text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-x-hidden">
      {/* Dynamic Background Glow Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full blur-[120px] glow-purple pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full blur-[120px] glow-blue pointer-events-none z-0" />

      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8 z-10">
        
        {/* Banner section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center md:text-left md:flex md:items-center md:justify-between border-b border-purple-100/40 dark:border-purple-950/10 pb-6"
        >
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-500/10 dark:bg-indigo-400/10 px-3.5 py-1.5 rounded-full inline-block">
              AI Recommendation Engine
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white mt-3">
              Discover Your Perfect Career Path
            </h2>
            <p className="text-slate-500 dark:text-slate-450 mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
              Select your expertise, technical skills, and professional interests. CareerCompass AI leverages Cosine Similarity and TF-IDF models to map your best-suited careers.
            </p>
          </div>

          {selectedSkills.length > 0 && (
            <div className="flex gap-3 mt-4 md:mt-0 items-center justify-center md:justify-end">
              <button
                onClick={handleClearAll}
                className="p-3 rounded-xl border border-slate-200 dark:border-purple-950/30 bg-white/50 dark:bg-[#090620]/40 text-slate-650 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-105 active:scale-95 transition-all duration-200"
                title="Reset Selection"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button
                onClick={handleDownloadReport}
                className="glass-button-primary px-5 py-3 rounded-xl flex items-center gap-2 text-sm font-semibold"
              >
                <Download className="w-4 h-4" />
                <span>Export Report</span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Workspace Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left panel: Skill Selection Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1 glass-card p-6 rounded-3xl"
          >
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-1.5">
              <span>Create Skill Profile</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-450 mb-6 leading-relaxed">
              Filter by tags or type to find and toggle skills. Add at least one skill to generate real-time matches.
            </p>

            <SkillSelector
              selectedSkills={selectedSkills}
              onChange={setSelectedSkills}
            />
          </motion.div>

          {/* Right panel: Analytics and Recommended Results */}
          <div className="lg:col-span-2 flex flex-col gap-8 w-full">
            
            <AnimatePresence mode="wait">
              {selectedSkills.length === 0 ? (
                // Welcome / Empty State
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card rounded-3xl p-8 md:p-12 text-center flex flex-col items-center justify-center gap-6"
                >
                  <div className="bg-gradient-to-tr from-indigo-500/10 to-purple-600/10 p-6 rounded-full border border-indigo-200/20 dark:border-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                    <Compass className="w-12 h-12 animate-pulse" />
                  </div>
                  
                  <div>
                    <h4 className="text-2xl font-bold text-slate-800 dark:text-white">
                      Build Your Skills Profile
                    </h4>
                    <p className="text-slate-550 dark:text-slate-400 text-sm max-w-md mx-auto mt-2 leading-relaxed">
                      Select your skills in the left panel to trigger the Content-Based Filtering vector engine. Career recommendations will load instantly.
                    </p>
                  </div>

                  <div className="w-full max-w-md border-t border-purple-100/40 dark:border-purple-950/10 pt-6">
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      Popular Quick Start Tags
                    </span>
                    <div className="flex flex-wrap gap-2 justify-center mt-3">
                      {["Python", "Machine Learning", "React", "Node.js", "UI/UX Design", "SQL", "Cloud Computing"].map(skill => (
                        <button
                          key={`pop-${skill}`}
                          onClick={() => handleSelectPopularSkill(skill)}
                          className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-300 border border-indigo-150/40 dark:border-indigo-900/40 hover:bg-indigo-100/50 dark:hover:bg-indigo-950/40 hover:scale-105 active:scale-95 transition-all duration-200"
                        >
                          + {skill}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                // Recommendations State
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-8 w-full"
                >
                  {/* Dashboard stats panel */}
                  <AnalyticsDashboard analytics={analytics} />

                  {/* Recommendation Results Listing */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-indigo-500" />
                        <span>Recommended Careers for You</span>
                      </h4>
                      <span className="text-xs text-slate-550 dark:text-slate-500 font-semibold">
                        Showing top 5 matches
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {recommendations.map(rec => (
                        <div key={rec.career.career} className={recommendations.indexOf(rec) === 0 ? "md:col-span-2" : "md:col-span-1"}>
                          <CareerCard
                            career={rec.career}
                            matchScore={rec.matchScore}
                            userSkills={selectedSkills}
                            onViewRoadmap={() => handleViewRoadmap(rec.career)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </main>

      {/* Floating Footer */}
      <footer className="w-full border-t border-purple-100/30 dark:border-purple-950/10 py-6 bg-white/30 dark:bg-[#030014]/30 backdrop-blur-sm z-10 text-center mt-12">
        <p className="text-xs text-slate-500 dark:text-slate-500 font-medium">
          CareerCompass AI &copy; {new Date().getFullYear()} - Professional Content-Based Filtering Recommendation Platform
        </p>
      </footer>

      {/* Detailed Career Roadmap Modal */}
      <RoadmapModal
        career={activeRoadmapCareer}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        userSkills={selectedSkills}
      />
    </div>
  );
}

export default App;
