"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { InnerScreen } from "@/components/landing/InnerScreen";

export function MacBookTransition() {
  const zoomRef = useRef<HTMLDivElement>(null);

  // Track the zoom section's scroll
  const { scrollYProgress } = useScroll({
    target: zoomRef,
    offset: ["start end", "start start"],
  });

  // Scale from small (matching inner screen size) to full viewport
  const zoomScale = useTransform(scrollYProgress, [0, 1], [0.45, 1]);
  const zoomOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <div className="relative w-full bg-[#F3F0EA]">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute inset-0 grain-overlay opacity-[0.022] mix-blend-multiply" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(215,193,161,0.12) 0%, transparent 55%)",
          }}
        />
      </div>

      {/* Phase 1: MacBook scroll — original Aceternity, untouched */}
      <MacbookScroll
        showGradient={false}
        title={
          <span className="font-display font-light tracking-tight text-[#2C2C2C] text-4xl md:text-5xl">
            Let&apos;s dive deeper.
          </span>
        }
      >
        <InnerScreen />
      </MacbookScroll>

      {/* Phase 2: Zoom into the screen — fills the viewport */}
      <div
        ref={zoomRef}
        className="relative w-full bg-[#F3F0EA] -mt-[50vh]"
        style={{ height: "100vh" }}
      >
        <motion.div
          style={{
            scale: zoomScale,
            opacity: zoomOpacity,
          }}
          className="sticky top-0 h-screen w-full flex items-center justify-center bg-[#F3F0EA] will-change-transform origin-center overflow-hidden"
        >
          {/* Grain */}
          <div className="absolute inset-0 grain-overlay opacity-[0.025] mix-blend-multiply pointer-events-none" />

          {/* Ambient warmth */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] max-w-[1000px] max-h-[1000px] rounded-full blur-[140px] opacity-[0.12]"
              style={{
                background:
                  "radial-gradient(ellipse at center, #D7C1A1 0%, transparent 70%)",
              }}
            />
          </div>

          {/* The hero text — the screen you enter */}
          <div className="relative z-10 text-center px-8 max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#8A8175] font-medium mb-5">
              Aks OS
            </p>
            <h2 className="text-[clamp(2.5rem,5.5vw,5rem)] text-center font-light tracking-tight leading-[1.1] text-[#2C2C2C]">
              Your digital life,
              <br />
              <span className="font-serif italic text-[#A48763]">
                recalibrated.
              </span>
            </h2>
            <p className="mt-6 text-center text-sm md:text-base text-[#8A8175] max-w-md mx-auto leading-relaxed font-light">
              A new relationship with technology. No notifications. No
              clutter. Just pure intentionality.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
