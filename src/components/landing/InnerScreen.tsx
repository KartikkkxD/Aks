"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Static screen content inside the MacBook display.
 * Shows the Aks OS preview with "Your digital life, recalibrated" centered.
 * Content stays static — the MacBook's own scale/translate creates the zoom effect.
 */
export const InnerScreen = () => {
  return (
    <div className="w-full h-full bg-[#F3F0EA] text-[#2C2C2C] overflow-hidden relative">
      {/* Ambient warmth */}
      <motion.div
        animate={{ opacity: [0.35, 0.5, 0.35], scale: [1, 1.04, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/4 top-[15%] w-[55%] h-[45%] -translate-x-1/2 rounded-full blur-[48px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, #D7C1A1 0%, transparent 70%)",
        }}
      />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-30 flex justify-between items-center px-[6%] py-[4%]">
        <span className="text-[7px] font-display font-light text-[#1a1a1a] tracking-tight">
          Aks OS
        </span>
        <div className="flex gap-[12px] text-[4px] uppercase tracking-[0.15em] text-[#8A8175]/80 font-medium">
          <span>Reflection</span>
          <span>Clarity</span>
        </div>
      </div>

      {/* Hero text — dead centre */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
        <h1 className="text-[12px] md:text-[14px] text-center font-light tracking-tight leading-[1.15] text-[#2C2C2C]">
          Your digital life,
          <br />
          <span className="font-serif italic text-[#A48763]">recalibrated.</span>
        </h1>
        <p className="mt-[6px] text-center text-[3px] text-[#8A8175] max-w-[180px] leading-relaxed font-light">
          A new relationship with technology. No notifications. No clutter.
          Just pure intentionality and behavioral awareness.
        </p>
      </div>

      {/* Focus Session card — left */}
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[6%] bottom-[14%] w-[28%] z-10"
      >
        <div className="bg-white/50 backdrop-blur-md border border-white/50 rounded-lg p-[8%] shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
          <p className="text-[3px] uppercase tracking-[0.2em] text-[#D4A373] font-bold mb-[4px]">
            Focus Session
          </p>
          <p className="text-[6px] font-medium text-[#2C2C2C]">Deep Work</p>
          <div className="mt-[6px] h-[2px] w-full bg-black/5 rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-[#D4A373] rounded-full" />
          </div>
        </div>
      </motion.div>

      {/* Widget card — right */}
      <motion.div
        animate={{ y: [0, 3, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute right-[6%] bottom-[8%] w-[24%] z-10"
      >
        <div className="bg-white/50 backdrop-blur-md border border-white/50 rounded-lg p-[8%] shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col gap-[4px]">
          <div className="h-[2px] w-full bg-black/5 rounded-full" />
          <div className="h-[2px] w-3/4 bg-black/5 rounded-full" />
          <div className="h-[2px] w-1/2 bg-black/5 rounded-full" />
          <div className="h-[6px] w-full bg-[#E8E1D5] rounded mt-[3px]" />
        </div>
      </motion.div>

      {/* Journal shard — top right */}
      <motion.div
        animate={{ y: [0, -4, 0], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-[18%] max-w-[35%] rounded-md bg-white/45 backdrop-blur-lg border border-white/50 p-[4%] shadow-[0_6px_24px_rgba(0,0,0,0.04)] z-10"
      >
        <p className="text-[2.5px] uppercase tracking-widest text-[#A48763] mb-[3px]">
          Nov 02
        </p>
        <p className="text-[3.5px] font-light text-[#5C5C5C] leading-relaxed italic font-serif">
          The quietest hours are the only ones where you can truly hear yourself.
        </p>
      </motion.div>
    </div>
  );
};
