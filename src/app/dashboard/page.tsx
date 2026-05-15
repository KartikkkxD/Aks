"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { PenLine } from "lucide-react";

const lifeSpaces = [
  "Home",
  "Professional",
  "Social",
  "Creative",
  "Private"
];

// Reusable elegant panel component
const Panel = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
    className={`relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.02)] overflow-hidden group hover:bg-white/15 transition-colors duration-700 ${className}`}
  >
    {children}
  </motion.div>
);

export default function Dashboard() {
  const [activeSpace, setActiveSpace] = useState("Home");
  const [currentTime, setCurrentTime] = useState("");
  const [timeState, setTimeState] = useState({
    timeOfDay: "morning",
    dayName: "Monday"
  });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }));
      
      const hour = now.getHours();
      let timeOfDay = "morning";
      if (hour >= 12 && hour < 17) timeOfDay = "afternoon";
      else if (hour >= 17 && hour < 21) timeOfDay = "evening";
      else if (hour >= 21 || hour < 4) timeOfDay = "night";

      setTimeState({
        timeOfDay,
        dayName: now.toLocaleDateString('en-US', { weekday: 'long' })
      });
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const { timeOfDay, dayName } = timeState;

  // Dynamic greetings based on real time
  const getGreeting = () => {
    if (timeOfDay === "morning") return `Slow ${dayName.toLowerCase()} morning.`;
    if (timeOfDay === "afternoon") return "Midday clarity.";
    if (timeOfDay === "evening") return `${dayName} evenings feel quieter lately.`;
    return "You usually think more clearly around this hour.";
  };

  const getSubGreeting = () => {
    if (timeOfDay === "morning") return "Nothing from today yet.";
    if (timeOfDay === "afternoon") return "Your thoughts feel scattered today.";
    if (timeOfDay === "evening") return "A quieter evening today.";
    return "You've been quieter this week.";
  };

  const isNight = timeOfDay === "night" || timeOfDay === "evening";

  return (
    <div 
      className="h-screen w-full relative overflow-hidden font-sans selection:bg-[#A48763]/20 flex text-[#121212]"
      style={{
        backgroundColor: isNight ? "#E6DFD3" : "#F3F0EA",
        transition: "background-color 4s cubic-bezier(0.16, 1, 0.3, 1)"
      }}
    >
      
      {/* Time-Aware Atmospheric Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          animate={{ 
            opacity: isNight ? [0.15, 0.25, 0.15] : [0.1, 0.15, 0.1], 
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/4 -translate-x-1/2 top-1/4 w-[60vw] max-w-[900px] h-[60vw] max-h-[900px] rounded-full blur-[140px]"
          style={{ background: isNight ? 'radial-gradient(ellipse at center, #C8AE88 0%, transparent 70%)' : 'radial-gradient(ellipse at center, #D7C1A1 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ 
            opacity: isNight ? [0.1, 0.2, 0.1] : [0.05, 0.1, 0.05], 
            scale: [1, 1.02, 1] 
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute right-1/4 translate-x-1/4 bottom-1/4 w-[50vw] max-w-[700px] h-[50vw] max-h-[700px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(ellipse at center, #E6DED1 0%, transparent 70%)' }}
        />
        
        {/* Nighttime deep shadow overlay */}
        <div 
          className="absolute inset-0 transition-opacity duration-[4000ms] mix-blend-multiply pointer-events-none"
          style={{ 
            background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.12) 100%)',
            opacity: isNight ? 1 : 0 
          }}
        />

        <div className="absolute inset-0 grain-overlay opacity-[0.035] mix-blend-multiply" />
      </div>

      {/* Left Navigation: Minimal & Editorial */}
      <nav className="relative z-20 w-56 lg:w-64 h-full flex flex-col justify-between py-12 pl-12 pr-6 border-r border-[#5C5C5C]/[0.03]">
        <div className="text-xl tracking-tight font-display font-light text-[#1a1a1a]">
          Aks
        </div>

        <div className="flex flex-col gap-6 mt-20 flex-1">
          {lifeSpaces.map((space) => (
            <button
              key={space}
              onClick={() => setActiveSpace(space)}
              className="text-left relative group py-1"
            >
              <span className={`text-[13.5px] font-light transition-colors duration-700 ${
                activeSpace === space 
                  ? "text-[#121212]" 
                  : "text-[#5C5C5C]/40 group-hover:text-[#5C5C5C]"
              }`}>
                {space}
              </span>
              {activeSpace === space && (
                <motion.div
                  layoutId="activeSpaceIndicator"
                  className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2 w-[3px] h-[3px] rounded-full bg-[#A48763]"
                  transition={{ type: "spring", stiffness: 300, damping: 35 }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[9px] uppercase tracking-widest text-[#5C5C5C]/30">{currentTime || "—"}</p>
        </div>
      </nav>

      {/* Main Dashboard Grid Area */}
      <main className="relative z-20 flex-1 h-full overflow-y-auto px-12 lg:px-20 py-16 scrollbar-hide">
        <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-10 pb-20">
          
          {/* Header & Greeting */}
          <div className="flex items-end justify-between w-full">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-3xl md:text-[2.5rem] font-display font-light text-[#121212] tracking-tight mb-3">
                {getGreeting()}
              </h1>
              <p className="text-[13.5px] font-light text-[#5C5C5C]/60 tracking-wide">
                {getSubGreeting()}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.4 }}
            >
              <Link href="/write" className="flex items-center gap-2.5 px-6 py-3 bg-white/20 backdrop-blur-xl border border-white/40 text-[#121212] rounded-full text-[12px] uppercase tracking-widest font-medium hover:bg-[#A48763]/10 hover:border-[#A48763]/30 hover:text-[#A48763] transition-all duration-500 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                <PenLine size={14} strokeWidth={1.5} />
                <span>Write</span>
              </Link>
            </motion.div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-min">
            
            {/* Memory Resurfacing (Large Featured Panel) */}
            <Panel className="col-span-1 md:col-span-2 lg:col-span-2 p-8" delay={0.2}>
              <p className="text-[9px] uppercase tracking-[0.15em] text-[#A48763] font-medium mb-5">From 18 days ago</p>
              <p className="text-[18px] lg:text-[22px] font-light text-[#121212] leading-[1.6] mb-8">
                "I keep thinking about how much time I spend preparing to do the work instead of just doing it. The stillness that usually follows a long rush never arrives."
              </p>
              <p className="text-[12px] font-serif italic text-[#5C5C5C]/60">
                You've returned to this thought before.
              </p>
            </Panel>

            {/* Quiet Reminders / Intentions */}
            <Panel className="col-span-1 md:col-span-1 lg:col-span-1 p-8" delay={0.3}>
              <p className="text-[9px] uppercase tracking-[0.15em] text-[#5C5C5C]/50 font-medium mb-6">Quiet Reminders</p>
              <div className="flex flex-col gap-4">
                <label className="flex items-start gap-3 group/reminder cursor-pointer">
                  <div className="mt-1 w-2.5 h-2.5 rounded-[2px] border border-[#5C5C5C]/30 group-hover/reminder:border-[#A48763]/60 transition-colors" />
                  <span className="text-[13px] font-light text-[#5C5C5C]/80 leading-relaxed group-hover/reminder:text-[#121212] transition-colors">Write before sleeping.</span>
                </label>
                <label className="flex items-start gap-3 group/reminder cursor-pointer">
                  <div className="mt-1 w-2.5 h-2.5 rounded-[2px] border border-[#5C5C5C]/30 group-hover/reminder:border-[#A48763]/60 transition-colors" />
                  <span className="text-[13px] font-light text-[#5C5C5C]/80 leading-relaxed group-hover/reminder:text-[#121212] transition-colors">Finish the unfinished thought.</span>
                </label>
                <label className="flex items-start gap-3 group/reminder cursor-pointer">
                  <div className="mt-1 w-2.5 h-2.5 rounded-[2px] border border-[#5C5C5C]/30 group-hover/reminder:border-[#A48763]/60 transition-colors" />
                  <span className="text-[13px] font-light text-[#5C5C5C]/80 leading-relaxed group-hover/reminder:text-[#121212] transition-colors">Avoid disappearing today.</span>
                </label>
              </div>
            </Panel>

            {/* Consistency / Streak */}
            <Panel className="col-span-1 md:col-span-1 lg:col-span-1 p-8 flex flex-col justify-between" delay={0.4}>
              <div>
                <p className="text-[9px] uppercase tracking-[0.15em] text-[#5C5C5C]/50 font-medium mb-3">Presence</p>
                <h3 className="text-[28px] font-display font-light text-[#121212]">7 <span className="text-lg text-[#5C5C5C]/50">nights</span></h3>
                <p className="text-[12.5px] font-light text-[#5C5C5C]/70 mt-1">Remembered this week.</p>
              </div>
              
              <div className="w-full flex items-center justify-between mt-8">
                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                  <div 
                    key={day} 
                    className={`w-[4px] rounded-full bg-[#A48763] ${day === 7 ? 'h-6 opacity-40' : 'h-3 opacity-100'}`} 
                  />
                ))}
              </div>
            </Panel>

            {/* Behavioral Observation */}
            <Panel className="col-span-1 md:col-span-2 lg:col-span-2 p-8" delay={0.5}>
              <p className="text-[9px] uppercase tracking-[0.15em] text-[#5C5C5C]/50 font-medium mb-4">Observation</p>
              <p className="text-[16px] font-light text-[#121212] leading-[1.6]">
                You write more honestly after midnight. Creative thoughts usually follow difficult days.
              </p>
            </Panel>

            {/* Recent Emotional States */}
            <Panel className="col-span-1 md:col-span-1 lg:col-span-2 p-8" delay={0.6}>
              <p className="text-[9px] uppercase tracking-[0.15em] text-[#5C5C5C]/50 font-medium mb-5">Atmosphere</p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full border border-[#5C5C5C]/10 text-[12.5px] font-light text-[#5C5C5C]/80 bg-white/5">restless</span>
                <span className="px-4 py-2 rounded-full border border-[#5C5C5C]/10 text-[12.5px] font-light text-[#5C5C5C]/80 bg-white/5">uncertain</span>
                <span className="px-4 py-2 rounded-full border border-[#A48763]/20 text-[12.5px] font-light text-[#121212] bg-[#A48763]/5">clearer lately</span>
              </div>
            </Panel>

            {/* Care Points */}
            <Panel className="col-span-1 md:col-span-3 lg:col-span-4 p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8" delay={0.7}>
              <div>
                <p className="text-[9px] uppercase tracking-[0.15em] text-[#5C5C5C]/50 font-medium mb-2">Care Level</p>
                <p className="text-[13px] font-light text-[#121212]">How much attention have you given yourself lately?</p>
              </div>
              <div className="flex items-center gap-12 w-full md:w-auto">
                <div className="flex flex-col gap-2 flex-1 md:flex-initial">
                  <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#5C5C5C]/60">
                    <span>Mental Clarity</span>
                    <span>High</span>
                  </div>
                  <div className="w-full md:w-32 h-[2px] bg-black/5 rounded-full overflow-hidden">
                    <div className="w-[80%] h-full bg-[#A48763]/60 rounded-full" />
                  </div>
                </div>
                <div className="flex flex-col gap-2 flex-1 md:flex-initial">
                  <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#5C5C5C]/60">
                    <span>Reflection</span>
                    <span>Stable</span>
                  </div>
                  <div className="w-full md:w-32 h-[2px] bg-black/5 rounded-full overflow-hidden">
                    <div className="w-[60%] h-full bg-[#5C5C5C]/40 rounded-full" />
                  </div>
                </div>
              </div>
            </Panel>

          </div>
        </div>
      </main>
    </div>
  );
}
