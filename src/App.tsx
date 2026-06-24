import { useState, useEffect, useMemo, useRef } from 'react';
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
  Play, ArrowRight, ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  // Pre-populate selection to exactly match the 3 selected tags in the mockup:
  // "Python", "SQL", "Machine Learning"
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['Python', 'SQL', 'Machine Learning']);

  // Roadmap modal state
  const [activeRoadmapCareer, setActiveRoadmapCareer] = useState<Career | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Explanation state for "How It Works"
  const [showHowItWorks, setShowHowItWorks] = useState<boolean>(false);

  // Compass rotation, proximity glow, and global cursor glow refs
  const needleRef = useRef<SVGSVGElement>(null);
  const compassContainerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const globalGlowRef = useRef<HTMLDivElement>(null);

  // Sync dark theme class permanently to html element
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }, []);

  // Window-wide cursor tracking for smooth compass needle rotation, proximity glow, and global background glow
  useEffect(() => {
    const mousePos = { x: 0, y: 0 };
    const currentAngle = { val: 25 }; // starts at 25deg as per mockup
    const globalGlowPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const currentGlowPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      globalGlowPos.x = e.clientX;
      globalGlowPos.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const updateCompass = () => {
      // 1. Update Compass pointer and proximity dial glow
      if (needleRef.current && compassContainerRef.current) {
        const rect = compassContainerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Calculate target angle pointing to the cursor
        const targetRad = Math.atan2(mousePos.y - centerY, mousePos.x - centerX);
        const targetAngleDeg = targetRad * (180 / Math.PI);

        // SVG needle top points vertically up (-90 deg), add 90 to align
        const targetAngleVal = targetAngleDeg + 90;

        // Shortest path interpolation to avoid wrap-around 360 spin
        let diff = targetAngleVal - currentAngle.val;
        diff = ((diff + 180) % 360) - 180;
        
        currentAngle.val += diff * 0.08;

        needleRef.current.style.transform = `rotate(${currentAngle.val}deg)`;

        // Adjust compass glow scale and opacity based on mouse distance
        if (glowRef.current) {
          const distance = Math.hypot(mousePos.x - centerX, mousePos.y - centerY);
          const maxGlowDistance = 600;
          const opacityVal = Math.max(0.1, Math.min(0.65, 1 - distance / maxGlowDistance));
          glowRef.current.style.opacity = opacityVal.toString();
          
          const scaleVal = 1 + Math.max(0, 0.12 * (1 - distance / maxGlowDistance));
          glowRef.current.style.transform = `scale(${scaleVal})`;
        }
      }

      // 2. Update Global Cursor ambient background glow
      if (globalGlowRef.current) {
        currentGlowPos.x += (globalGlowPos.x - currentGlowPos.x) * 0.08;
        currentGlowPos.y += (globalGlowPos.y - currentGlowPos.y) * 0.08;
        
        globalGlowRef.current.style.transform = `translate3d(${currentGlowPos.x}px, ${currentGlowPos.y}px, 0) translate(-50%, -50%)`;
        globalGlowRef.current.style.opacity = '1';
      }

      animationFrameId = requestAnimationFrame(updateCompass);
    };

    animationFrameId = requestAnimationFrame(updateCompass);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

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
    <div className="min-h-screen flex bg-[#030014] text-slate-100 font-sans selection:bg-purple-500/30 relative overflow-hidden">
      
      {/* Global Cursor-Following Ambient Glow (Extremely subtle, 0.05 opacity, 300px size, high blur) */}
      <div 
        ref={globalGlowRef} 
        className="fixed pointer-events-none z-0 rounded-full w-[300px] h-[300px] opacity-0 transition-opacity duration-700 pointer-events-none" 
        style={{ 
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.06) 0%, rgba(59, 130, 246, 0.04) 50%, transparent 100%)', 
          filter: 'blur(90px)' 
        }} 
      />

      {/* Dynamic Background Glow Elements */}
      <div className="absolute top-[5%] left-[20%] w-[50vw] h-[50vw] rounded-full blur-[130px] glow-purple pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[5%] w-[50vw] h-[50vw] rounded-full blur-[130px] glow-blue pointer-events-none z-0" />

      {/* LEFT SIDEBAR PANEL */}
      <aside className="w-56 flex-shrink-0 bg-[#07051a]/90 border-r border-purple-950/40 h-screen sticky top-0 hidden md:flex flex-col justify-between p-5 z-20 overflow-y-auto">
        <div className="space-y-6">
          {/* Brand Logo & Subtitle */}
          <div className="flex items-center gap-3 select-none pointer-events-none">
            <div className="bg-gradient-to-tr from-indigo-500 via-purple-600 to-pink-500 p-2 rounded-xl text-white shadow-lg shadow-purple-500/25">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Precision Target + Compass Hybrid Symbol */}
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-30" />
                <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                <path d="M12 2V5M12 19V22M2 12H5M19 12H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M12 8L13.8 12L12 16L10.2 12L12 8Z" fill="url(#logo-grad)" />
                <defs>
                  <linearGradient id="logo-grad" x1="12" y1="8" x2="12" y2="16" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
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
          {/* AI Engine Glowing Vector Space Card */}
          <div className="p-4 rounded-2xl bg-[#0c0828]/60 border border-purple-500/15 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold text-white tracking-wide">
              AI Recommendation Engine
            </span>
            
            {/* Animated Vector Matching System Graphic */}
            <div className="w-full h-24 relative flex items-center justify-center overflow-hidden my-3 bg-[#0d092d]/50 rounded-xl border border-purple-950/20">
              {/* Central glowing coordinate core */}
              <div className="w-6 h-6 rounded-full bg-indigo-500/10 border border-indigo-500/30 blur-[2px] absolute flex items-center justify-center pointer-events-none">
                <div className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse shadow-[0_0_12px_4px_rgba(168,85,247,0.7)]" />
              </div>
              
              {/* SVG containing coordinates, vectors, orbits and animated flows */}
              <svg className="absolute inset-0 w-full h-full text-indigo-500/40 pointer-events-none" viewBox="0 0 100 100">
                {/* Defs for gradients */}
                <defs>
                  <linearGradient id="flow-green" x1="50%" y1="50%" x2="30%" y2="25%">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="flow-blue" x1="50%" y1="50%" x2="74%" y2="34%">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="flow-pink" x1="50%" y1="50%" x2="50%" y2="78%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity="1" />
                  </linearGradient>
                </defs>

                {/* Isometric Coordinate Axis lines */}
                <line x1="50" y1="48" x2="16" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" strokeDasharray="2 2" />
                <line x1="50" y1="48" x2="84" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" strokeDasharray="2 2" />
                <line x1="50" y1="48" x2="50" y2="12" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" strokeDasharray="2 2" />

                {/* Concentric orbital rings */}
                <ellipse cx="50" cy="48" rx="42" ry="16" stroke="rgba(168,85,247,0.12)" strokeWidth="0.75" fill="none" transform="rotate(-15, 50, 48)" />
                <ellipse cx="50" cy="48" rx="32" ry="12" stroke="rgba(59,130,246,0.15)" strokeWidth="0.75" fill="none" transform="rotate(20, 50, 48)" />
                <ellipse cx="50" cy="48" rx="22" ry="8" stroke="rgba(236,72,153,0.1)" strokeWidth="0.5" fill="none" transform="rotate(-40, 50, 48)" />

                {/* Vector Connection Lines */}
                <line x1="50" y1="48" x2="30" y2="25" stroke="rgba(16,185,129,0.3)" strokeWidth="1" />
                <line x1="50" y1="48" x2="74" y2="34" stroke="rgba(59,130,246,0.3)" strokeWidth="1" />
                <line x1="50" y1="48" x2="50" y2="78" stroke="rgba(236,72,153,0.3)" strokeWidth="1" />

                {/* Flowing data particles along vectors (TF-IDF flow indicators) */}
                <path d="M 50,48 L 30,25" stroke="url(#flow-green)" strokeWidth="1.5" strokeDasharray="6 14" className="animate-flow" />
                <path d="M 50,48 L 74,34" stroke="url(#flow-blue)" strokeWidth="1.5" strokeDasharray="8 18" className="animate-flow" style={{ animationDuration: '2.5s' }} />
                <path d="M 50,48 L 50,78" stroke="url(#flow-pink)" strokeWidth="1.5" strokeDasharray="5 12" className="animate-flow" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} />

                {/* Glowing target nodes (Cosine Similarity nodes) */}
                <circle cx="30" cy="25" r="2.5" fill="#10b981" />
                <circle cx="30" cy="25" r="5" stroke="#10b981" strokeWidth="0.5" fill="none" className="animate-ping" style={{ animationDuration: '3s' }} />
                
                <circle cx="74" cy="34" r="2.5" fill="#3b82f6" />
                <circle cx="74" cy="34" r="5" stroke="#3b82f6" strokeWidth="0.5" fill="none" className="animate-ping" style={{ animationDuration: '2.5s' }} />

                <circle cx="50" cy="78" r="2.5" fill="#ec4899" />
                <circle cx="50" cy="78" r="5" stroke="#ec4899" strokeWidth="0.5" fill="none" className="animate-ping" style={{ animationDuration: '2s' }} />

                {/* Ambient floating vector particles */}
                <circle cx="20" cy="40" r="1" fill="#818cf8" className="animate-pulse" />
                <circle cx="80" cy="22" r="1.2" fill="#a855f7" className="animate-pulse" style={{ animationDelay: '1s' }} />
                <circle cx="65" cy="70" r="1" fill="#ec4899" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
                <circle cx="35" cy="62" r="1" fill="#10b981" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
              </svg>

              {/* Extra fast rotating loop overlay for visual depth */}
              <div className="absolute w-20 h-20 border border-indigo-500/10 rounded-full animate-spin-slow pointer-events-none" style={{ animationDuration: '5s', borderStyle: 'dashed' }} />
              <div className="absolute w-12 h-12 border border-pink-500/10 rounded-full animate-spin-slow pointer-events-none" style={{ animationDuration: '3s', animationDirection: 'reverse', borderStyle: 'dotted' }} />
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
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        
        {/* TOP PROFILE HEADER */}
        <header className="h-14 border-b border-purple-950/10 flex items-center justify-end px-6 sm:px-8 gap-4 bg-transparent">
          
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
              
              {/* Compass Dial Outer Circles (Proximity ambient glow only, no outlines) */}
              <div ref={glowRef} className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-purple-600/15 to-indigo-600/15 blur-xl pointer-events-none transition-all duration-300 select-none outline-none border-none" style={{ opacity: 0.3 }} />
              
              {/* Concentric rotating outer rings (Dashed/dotted only, solid outlines removed to prevent hover circles) */}
              <svg className="absolute w-52 h-52 text-indigo-500/20 animate-spin-slow pointer-events-none select-none outline-none border-none" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.5" fill="none" strokeDasharray="3 6" />
                {/* Solid inner outline removed to prevent hover circles outline bugs */}
                <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.5" fill="none" strokeDasharray="1 5" />
                {/* Node dots */}
                <circle cx="50" cy="2" r="1.5" fill="#a855f7" />
                <circle cx="98" cy="50" r="1.5" fill="#3b82f6" />
                <circle cx="50" cy="98" r="1.5" fill="#10b981" />
                <circle cx="2" cy="50" r="1.5" fill="#f59e0b" />
              </svg>
              
              <svg className="absolute w-44 h-44 text-purple-500/15 animate-spin-slow pointer-events-none select-none outline-none border-none" style={{ animationDirection: 'reverse', animationDuration: '28s' }} viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="0.5" fill="none" strokeDasharray="4 8" />
                {/* Solid inner outline removed to prevent hover circles outline bugs */}
                <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="0.3" fill="none" strokeDasharray="1 4" />
              </svg>

              {/* 3D Stylized Compass Center Dial */}
              <div ref={compassContainerRef} className="relative w-40 h-40 rounded-full bg-gradient-to-b from-[#1b154b] to-[#0c0828] border border-purple-500/20 shadow-2xl flex items-center justify-center animate-float pointer-events-none">
                {/* Compass details */}
                <div className="absolute inset-2 rounded-full border border-purple-500/10 flex items-center justify-center">
                  <div className="w-full h-full border-t border-b border-purple-500/10 rounded-full rotate-45" />
                  <div className="w-full h-full border-l border-r border-purple-500/10 rounded-full rotate-45" />
                </div>
                
                {/* 3D Needle rendering (Controlled by ref via requestAnimationFrame) */}
                <svg ref={needleRef} className="w-32 h-32 text-indigo-400 drop-shadow-[0_4px_16px_rgba(99,102,241,0.5)] transition-transform duration-100 ease-out" viewBox="0 0 100 100" style={{ transform: 'rotate(25deg)' }}>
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
