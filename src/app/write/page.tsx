"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function WritePage() {
  const [content, setContent] = useState("");
  const [activeSpace, setActiveSpace] = useState("Private");

  // Intensity grows as the user types, maxing out at 1 (around 200 characters)
  const writeIntensity = Math.min(content.length / 200, 1);
  const isPrivate = activeSpace === "Private";

  return (
    <div 
      className="h-screen w-full relative overflow-hidden font-sans selection:bg-[#A48763]/20 flex flex-col text-[#121212]"
      style={{
        backgroundColor: isPrivate ? "#E8E1D5" : "#F3F0EA",
        transition: "background-color 2.5s cubic-bezier(0.16, 1, 0.3, 1)"
      }}
    >
      {/* Time-Aware Atmospheric Background Layers */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          animate={{ 
            opacity: isPrivate ? [0.1, 0.18, 0.1] : [0.15, 0.25, 0.15], 
            scale: [1 + (writeIntensity * 0.05), 1.02 + (writeIntensity * 0.05), 1 + (writeIntensity * 0.05)],
            filter: `blur(${140 + (writeIntensity * 40)}px)`
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/4 -translate-x-1/2 top-1/4 w-[60vw] max-w-[800px] h-[60vw] max-h-[800px] rounded-full"
          style={{ background: 'radial-gradient(ellipse at center, #D7C1A1 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ 
            opacity: isPrivate ? [0.08, 0.15, 0.08] : [0.1, 0.2, 0.1], 
            scale: [1 + (writeIntensity * 0.03), 1.05 + (writeIntensity * 0.03), 1 + (writeIntensity * 0.03)] 
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute right-1/4 translate-x-1/4 bottom-1/4 w-[50vw] max-w-[600px] h-[50vw] max-h-[600px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(ellipse at center, #E6DED1 0%, transparent 70%)' }}
        />
        
        {/* Subtle Private space shadow overlay */}
        <motion.div
          animate={{ opacity: isPrivate ? 0.3 : 0 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.08)_100%)] mix-blend-multiply"
        />
        <div className="absolute inset-0 grain-overlay opacity-[0.035] mix-blend-multiply" />
      </div>

      {/* Top Navigation */}
      <nav className="relative z-20 w-full px-8 py-8 flex justify-between items-center">
        <Link 
          href="/dashboard" 
          className="flex items-center gap-2 text-sm font-light text-[#5C5C5C]/60 hover:text-[#121212] transition-colors group"
        >
          <ArrowLeft size={16} strokeWidth={1.5} className="group-hover:-translate-x-1 transition-transform" />
          <span>Home</span>
        </Link>

        {/* Space Selector */}
        <div className="flex items-center gap-6">
          {["Professional", "Creative", "Private"].map((space) => (
            <button
              key={space}
              onClick={() => setActiveSpace(space)}
              className={`text-[11px] uppercase tracking-widest font-medium transition-all duration-700 ${
                activeSpace === space 
                  ? "text-[#A48763]" 
                  : "text-[#5C5C5C]/30 hover:text-[#5C5C5C]/60"
              }`}
            >
              {space}
            </button>
          ))}
        </div>
      </nav>

      {/* Center Writing Environment (Easel Inspired Infinite Canvas) */}
      <main 
        className="relative z-10 flex-1 w-full overflow-y-auto flex flex-col items-center scrollbar-hide cursor-text"
        onClick={() => document.getElementById('aks-editor')?.focus()}
      >
        {/* Subtle Spatial Grid (Arc Easel inspired) */}
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
          style={{
            backgroundImage: `radial-gradient(circle, ${isPrivate ? 'rgba(92,92,92,0.06)' : 'rgba(92,92,92,0.04)'} 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 80%)'
          }}
        />

        <motion.div 
          initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[700px] flex flex-col min-h-full px-8 lg:px-16 py-20 z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: content.length > 0 ? 0 : 1, y: content.length > 0 ? -5 : 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 pointer-events-none"
          >
            <p className="text-[13px] font-light text-[#5C5C5C]/50 tracking-wide font-serif italic">
              Make space for what actually matters.
            </p>
          </motion.div>

          <input 
            type="text" 
            placeholder="Title" 
            className="w-full text-[2.75rem] lg:text-[3.5rem] font-display font-light bg-transparent border-none outline-none placeholder:text-[#5C5C5C]/15 text-[#121212] mb-10 transition-colors caret-[#A48763]"
          />
          
          <textarea 
            id="aks-editor"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Today still feels unrecorded..." 
            className="w-full flex-1 text-[1.15rem] lg:text-[1.25rem] font-light leading-[2.4] tracking-wide bg-transparent border-none outline-none placeholder:text-[#5C5C5C]/20 text-[#2A2A2A] resize-none caret-[#A48763] pb-40"
            spellCheck={false}
          />
        </motion.div>
      </main>

      {/* Floating Contextual Save Indicator */}
      <AnimatePresence>
        {content.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-12 right-12 bg-white/20 backdrop-blur-md border border-white/30 px-5 py-2.5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex items-center gap-2 pointer-events-none z-30"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#A48763] animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-[#5C5C5C]/60">Captured quietly</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
