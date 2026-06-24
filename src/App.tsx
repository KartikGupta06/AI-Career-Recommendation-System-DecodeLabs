import { useState, useEffect, useMemo } from 'react';
import { SkillSelector } from './components/SkillSelector';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { CareerCard } from './components/CareerCard';
import { RoadmapModal } from './components/RoadmapModal';
import { getRecommendations } from './utils/recommendation';
import { downloadReport } from './utils/reportGenerator';
import type { Career } from './data/careers';
import { 
  Compass, Download, LayoutDashboard, UserCheck, 
  Sparkles, GitMerge, BarChart3, Heart, Settings, 
  Play, Moon, Sun, ArrowRight, ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  // Theme state: default to dark to match the screenshot
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return true; // default to dark
  });

  // Pre-populate selection to exactly match the 3 selected tags in the mockup:
  // "Python", "SQL", "Machine Learning"
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['Python', 'SQL', 'Machine Learning']);

  // Roadmap modal state
  const [activeRoadmapCareer, setActiveRoadmapCareer] = useState<Career | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Explanation state for "How It Works"
  const [showHowItWorks, setShowHowItWorks] = useState<boolean>(false);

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

  const handleViewRoadmap = (career: Career) => {
    setActiveRoadmapCareer(career);
    setIsModalOpen(true);
  };

  const handleDownloadReport = () => {
    downloadReport(selectedSkills, recommendations);
  };


  const scrollToSkills = () => {
    const element = document.getElementById('skills-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex bg-[#030014] text-slate-100 font-sans selection:bg-purple-500/30 relative">
      
      {/* Dynamic Background Glow Elements */}
      <div className="absolute top-[5%] left-[20%] w-[50vw] h-[50vw] rounded-full blur-[130px] glow-purple pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[5%] w-[50vw] h-[50vw] rounded-full blur-[130px] glow-blue pointer-events-none z-0" />

      {/* LEFT SIDEBAR PANEL */}
      <aside className="w-68 flex-shrink-0 bg-[#07051a]/90 border-r border-purple-950/40 h-screen sticky top-0 hidden md:flex flex-col justify-between p-5 z-20 overflow-y-auto">
        <div className="space-y-6">
          {/* Brand Logo & Subtitle */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-indigo-500 via-purple-600 to-pink-500 p-2.5 rounded-xl text-white shadow-lg shadow-purple-500/25">
              <Compass className="w-5 h-5 animate-float" style={{ transform: 'rotate(45deg)' }} />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-white tracking-tight leading-none">
                CareerCompass AI
              </h1>
              <span className="text-[10px] font-bold text-indigo-400/80 mt-1 block">
                AI-Powered Career Guidance
              </span>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-500/15 to-indigo-500/10 border border-purple-500/20 text-white shadow-md">
              <LayoutDashboard className="w-4 h-4 text-purple-400" />
              Dashboard
            </button>
            <button 
              onClick={scrollToSkills}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-purple-300/60 hover:text-white hover:bg-purple-950/15 transition-all"
            >
              <UserCheck className="w-4 h-4" />
              Skills Profile
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-purple-300/60 hover:text-white hover:bg-purple-950/15 transition-all">
              <Sparkles className="w-4 h-4" />
              Recommendations
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-purple-300/60 hover:text-white hover:bg-purple-950/15 transition-all">
              <GitMerge className="w-4 h-4" />
              Roadmaps
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-purple-300/60 hover:text-white hover:bg-purple-950/15 transition-all">
              <BarChart3 className="w-4 h-4" />
              Analytics
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-purple-300/60 hover:text-white hover:bg-purple-950/15 transition-all">
              <Heart className="w-4 h-4" />
              Saved Careers
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-purple-300/60 hover:text-white hover:bg-purple-950/15 transition-all">
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="space-y-4 pt-4 border-t border-purple-950/30">
          {/* AI Engine Glowing Orb Card */}
          <div className="p-4 rounded-2xl bg-[#0c0828]/60 border border-purple-500/15 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold text-white tracking-wide">
              AI Recommendation Engine
            </span>
            
            {/* Animated Sphere Graphic */}
            <div className="w-full h-24 relative flex items-center justify-center overflow-hidden my-3 bg-[#0d092d]/50 rounded-xl border border-purple-950/20">
              {/* Central glowing core */}
              <div className="w-7 h-7 rounded-full bg-purple-500 blur-sm animate-pulse-slow shadow-[0_0_20px_6px_rgba(168,85,247,0.7)] z-10" />
              
              {/* Outer rotating orbit rings */}
              <svg className="absolute w-20 h-20 text-indigo-500/40 animate-spin-slow" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="4 6" />
                <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="0.75" fill="none" strokeDasharray="3 3" />
                <circle cx="90" cy="50" r="3" fill="#ec4899" />
                <circle cx="22" cy="78" r="2" fill="#3b82f6" />
              </svg>
              
              {/* Inner fast rotating ring */}
              <svg className="absolute w-16 h-16 text-pink-500/30 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '8s' }} viewBox="0 0 100 100">
                <ellipse cx="50" cy="50" rx="35" ry="12" stroke="currentColor" strokeWidth="0.75" fill="none" style={{ transform: 'rotate(30deg)', transformOrigin: 'center' }} />
                <ellipse cx="50" cy="50" rx="35" ry="12" stroke="currentColor" strokeWidth="0.75" fill="none" style={{ transform: 'rotate(-30deg)', transformOrigin: 'center' }} />
                <circle cx="15" cy="50" r="2" fill="#10b981" />
              </svg>
            </div>

            <p className="text-[10px] font-semibold text-slate-400 leading-relaxed mb-3">
              Using TF-IDF & Cosine Similarity to match you with the best career opportunities.
            </p>
            
            <button 
              onClick={() => setShowHowItWorks(true)}
              className="w-full py-1.5 rounded-lg text-[10px] font-bold text-[#818cf8] border border-purple-500/25 bg-purple-500/5 hover:bg-purple-500/10 transition-all"
            >
              Learn More
            </button>
          </div>

          {/* Dark Mode Switcher */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2 text-slate-300">
              <Sun className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs font-bold">Dark Mode</span>
            </div>
            <label className="switch-toggle">
              <input 
                type="checkbox" 
                checked={darkMode} 
                onChange={() => setDarkMode(!darkMode)} 
              />
              <span className="slider-toggle"></span>
            </label>
          </div>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        
        {/* TOP PROFILE HEADER */}
        <header className="h-14 border-b border-purple-950/10 flex items-center justify-end px-6 sm:px-8 gap-4 bg-transparent">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl border border-purple-950/20 bg-purple-950/10 text-purple-400/80 hover:text-purple-300 hover:scale-105 active:scale-95 transition-all"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          
          <div className="flex items-center gap-2 bg-[#0c0828]/50 border border-purple-950/20 px-3.5 py-1.5 rounded-full cursor-pointer hover:bg-purple-950/15 transition-all group">
            <div className="w-6 h-6 rounded-full bg-purple-600/30 border border-purple-500/40 text-purple-300 flex items-center justify-center font-bold text-xs">
              K
            </div>
            <span className="text-xs font-bold text-slate-200 group-hover:text-white">
              Kartik
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-300" />
          </div>
        </header>

        {/* SCROLLABLE CONTENT BODY */}
        <main className="flex-1 p-6 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
          
          {/* HERO PANEL */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-3 space-y-4">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg inline-block">
                Machine Learning
              </span>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Discover Your <br />
                Perfect <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Career Path</span> ✨
              </h2>
              
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-lg">
                Select your skills and let our AI engine analyze your profile to recommend the best career paths for you.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={scrollToSkills}
                  className="glass-button-primary px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2"
                >
                  <span>Build Your Skills Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setShowHowItWorks(true)}
                  className="glass-button-secondary px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>How It Works</span>
                </button>
              </div>
            </div>

            {/* Hero Right Compass Animation Graphic */}
            <div className="lg:col-span-2 relative h-[250px] w-full flex items-center justify-center overflow-visible">
              
              {/* Compass Dial Outer Circles */}
              <div className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-purple-600/10 to-indigo-600/10 blur-xl animate-pulse-slow pointer-events-none" />
              
              <svg className="absolute w-52 h-52 text-indigo-500/20 animate-spin-slow pointer-events-none" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.5" fill="none" strokeDasharray="3 6" />
                <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.5" fill="none" />
                {/* Node dots */}
                <circle cx="50" cy="2" r="1.5" fill="#a855f7" />
                <circle cx="98" cy="50" r="1.5" fill="#3b82f6" />
                <circle cx="50" cy="98" r="1.5" fill="#10b981" />
                <circle cx="2" cy="50" r="1.5" fill="#f59e0b" />
              </svg>

              {/* 3D Stylized Compass Center Dial */}
              <div className="relative w-40 h-40 rounded-full bg-gradient-to-b from-[#1b154b] to-[#0c0828] border border-purple-500/20 shadow-2xl flex items-center justify-center animate-float pointer-events-none">
                {/* Compass details */}
                <div className="absolute inset-2 rounded-full border border-purple-500/10 flex items-center justify-center">
                  <div className="w-full h-full border-t border-b border-purple-500/10 rounded-full rotate-45" />
                  <div className="w-full h-full border-l border-r border-purple-500/10 rounded-full rotate-45" />
                </div>
                
                {/* 3D Needle rendering */}
                <svg className="w-32 h-32 text-indigo-400 drop-shadow-[0_4px_16px_rgba(99,102,241,0.5)]" viewBox="0 0 100 100" style={{ transform: 'rotate(25deg)' }}>
                  {/* Top needle pointer (Blue) */}
                  <polygon points="50,15 57,50 50,45" fill="#3b82f6" />
                  <polygon points="50,15 43,50 50,45" fill="#60a5fa" />
                  {/* Bottom needle pointer (Darker/Red) */}
                  <polygon points="50,85 57,50 50,55" fill="#ec4899" />
                  <polygon points="50,85 43,50 50,55" fill="#f472b6" />
                  {/* Center pin cap */}
                  <circle cx="50" cy="50" r="4.5" fill="#ffffff" />
                  <circle cx="50" cy="50" r="2" fill="#3b82f6" />
                </svg>
              </div>

              {/* Floating skill tags around the compass needle */}
              <div className="absolute top-[8%] left-[24%] border border-emerald-500/30 bg-emerald-950/30 backdrop-blur-md text-emerald-300 font-bold px-2 py-0.5 text-[9px] rounded-lg shadow-sm animate-float pointer-events-none">
                Machine Learning
              </div>
              <div className="absolute top-[30%] left-[2%] border border-purple-500/30 bg-purple-950/30 backdrop-blur-md text-purple-300 font-bold px-2 py-0.5 text-[9px] rounded-lg shadow-sm animate-float-slow pointer-events-none">
                Python
              </div>
              <div className="absolute bottom-[10%] left-[20%] border border-indigo-500/30 bg-indigo-950/30 backdrop-blur-md text-indigo-300 font-bold px-2 py-0.5 text-[9px] rounded-lg shadow-sm animate-float pointer-events-none">
                Problem Solving
              </div>
              <div className="absolute top-[20%] right-[4%] border border-blue-500/30 bg-blue-950/30 backdrop-blur-md text-blue-300 font-bold px-2 py-0.5 text-[9px] rounded-lg shadow-sm animate-float-slow pointer-events-none">
                Data Science
              </div>
              <div className="absolute bottom-[25%] right-[2%] border border-amber-500/30 bg-amber-950/30 backdrop-blur-md text-amber-300 font-bold px-2 py-0.5 text-[9px] rounded-lg shadow-sm animate-float pointer-events-none">
                Cloud Computing
              </div>
            </div>
          </div>

          {/* STATS ANALYTICS ROW */}
          <AnalyticsDashboard analytics={analytics} />

          {/* TWO COLUMN SUB-LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            
            {/* Left Column: Build Your Skills Profile */}
            <section id="skills-section" className="glass-card p-5 sm:p-6 rounded-3xl space-y-4">
              <div>
                <h3 className="text-sm font-bold text-white tracking-wide">
                  Build Your Skills Profile
                </h3>
                <p className="text-[11px] text-slate-400 mt-1">
                  Search and select skills that match your expertise and interests
                </p>
              </div>

              <SkillSelector
                selectedSkills={selectedSkills}
                onChange={setSelectedSkills}
              />
            </section>

            {/* Right Column: Top Career Matches for You */}
            <section className="glass-card p-5 sm:p-6 rounded-3xl flex flex-col justify-between min-h-[460px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white tracking-wide">
                    Top Career Matches for You
                  </h3>
                  <button 
                    onClick={scrollToSkills}
                    className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                {/* Recommendations list */}
                <div className="space-y-2">
                  <AnimatePresence mode="popLayout">
                    {recommendations.length > 0 ? (
                      recommendations.slice(0, 5).map((rec, idx) => (
                        <motion.div
                          key={rec.career.career}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2, delay: idx * 0.05 }}
                        >
                          <CareerCard
                            index={idx + 1}
                            career={rec.career}
                            matchScore={rec.matchScore}
                            userSkills={selectedSkills}
                            onViewRoadmap={() => handleViewRoadmap(rec.career)}
                          />
                        </motion.div>
                      ))
                    ) : (
                      <div className="py-12 text-center text-slate-500 border border-dashed border-purple-950/20 rounded-2xl flex flex-col items-center justify-center gap-3">
                        <Compass className="w-8 h-8 text-purple-500/40 animate-pulse" />
                        <div>
                          <p className="text-xs font-bold text-slate-400">Build your profile to unlock recommendations</p>
                          <p className="text-[10px] text-slate-500 mt-1 max-w-[280px] mx-auto leading-relaxed">
                            No skills selected yet. Choose at least one skill in the left profile panel to begin analysis.
                          </p>
                        </div>
                        
                        {/* Quick Start Suggestions */}
                        <div className="flex flex-wrap justify-center gap-1.5 mt-2 px-6">
                          {['Python', 'SQL', 'Machine Learning', 'Cloud Computing', 'UI/UX Design'].map(skill => (
                            <button
                              key={`quick-${skill}`}
                              onClick={() => setSelectedSkills([skill])}
                              className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-[#140f35] border border-purple-500/20 text-purple-300 hover:bg-[#1a144c] transition-all"
                            >
                              + {skill}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Generate Detailed Report Button */}
              {selectedSkills.length > 0 && (
                <button
                  onClick={handleDownloadReport}
                  className="w-full mt-4 py-2.5 rounded-xl border border-purple-500/20 bg-purple-500/5 hover:bg-purple-500/10 text-xs font-bold text-[#818cf8] hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Generate Detailed Report</span>
                </button>
              )}
            </section>

          </div>

        </main>

        {/* FLOATING FOOTER */}
        <footer className="py-5 border-t border-purple-950/10 text-center bg-transparent mt-8">
          <p className="text-[10px] text-slate-500 font-bold tracking-wide">
            CareerCompass AI &copy; {new Date().getFullYear()} - Professional Content-Based Filtering Recommendation Platform
          </p>
        </footer>
      </div>

      {/* DETAILED ROADMAP MODAL POPUP */}
      <RoadmapModal
        career={activeRoadmapCareer}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        userSkills={selectedSkills}
      />

      {/* HOW IT WORKS MODAL */}
      <AnimatePresence>
        {showHowItWorks && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHowItWorks(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg glass-modal rounded-3xl p-6 relative z-10 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-purple-950/20 pb-3">
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  How CareerCompass AI Matches Work
                </h3>
                <button
                  onClick={() => setShowHowItWorks(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors"
                >
                  <XIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs text-slate-300 space-y-3 leading-relaxed">
                <p>
                  CareerCompass AI uses **Content-Based Filtering** to match your skill profile with industry career pathways.
                </p>
                <div className="p-3 bg-[#0d092d]/50 border border-purple-950/20 rounded-xl space-y-2">
                  <p className="font-bold text-white text-[11px]">Vector Similarity Mathematics:</p>
                  <ul className="list-disc pl-4 space-y-1 text-slate-400">
                    <li>**TF-IDF Weighting**: Scores each skill's frequency across careers. Common skills are balanced, while rare/specific skills get higher matching weights.</li>
                    <li>**Cosine Similarity**: Measures the angular distance between your skills vector and each career's profile vector in multidimensional mathematical space.</li>
                    <li>**Match Score**: Normalizes the similarity metric to a **0% - 100%** scale, sorting matches by precision.</li>
                  </ul>
                </div>
                <p>
                  As you select and search for skills, the dashboard recalculates similarity scores in **real time** to yield top career tracks instantly.
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setShowHowItWorks(false)}
                  className="glass-button-primary px-4 py-2 rounded-xl text-[11px] font-bold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Simple internal X icon helper for modals
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export default App;
