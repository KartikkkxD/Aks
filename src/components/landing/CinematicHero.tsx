"use client";

import { useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { IconArrowDown } from "@tabler/icons-react";
import Link from "next/link";

export function CinematicHero() {
  const revealRef = useRef<HTMLDivElement>(null);
  const rafId = useRef<number>(0);
  const pendingPos = useRef<{ x: number; y: number } | null>(null);

  // Clean up rAF on unmount
  useEffect(() => {
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!revealRef.current) return;

    const rect = revealRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Store the latest position but only commit once per frame
    pendingPos.current = { x, y };

    if (!rafId.current) {
      rafId.current = requestAnimationFrame(() => {
        if (pendingPos.current && revealRef.current) {
          revealRef.current.style.setProperty("--x", `${pendingPos.current.x}%`);
          revealRef.current.style.setProperty("--y", `${pendingPos.current.y}%`);
        }
        rafId.current = 0;
      });
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!revealRef.current) return;
    // Cancel any pending frame and reset smoothly
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = 0;
    }
    pendingPos.current = null;
    revealRef.current.style.setProperty("--x", `50%`);
    revealRef.current.style.setProperty("--y", `50%`);
  }, []);

  return (
    <section
      className="relative h-screen w-full overflow-hidden select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Base warm editorial off-white */}
      <div className="absolute inset-0 bg-[#F3F0EA]" />

      {/* Setting sun - soft radial gradient, very diffused */}
      <div className="absolute inset-0">
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-[20%] w-[80vw] max-w-[900px] h-[400px] rounded-full blur-[120px] opacity-[0.15]"
          style={{
            background: 'radial-gradient(ellipse at center, #D7C1A1 0%, #C8AE88 40%, transparent 70%)',
          }}
        />
      </div>

      {/* Mountain layer 3 - farthest, most transparent */}
      <div className="absolute inset-0">
        <div
          className="absolute bottom-0 left-0 right-0 h-[28vh] opacity-[0.08] clip-path-mountain-3"
          style={{
            background: 'linear-gradient(to top, #9A9290 0%, #A8A19C 50%, transparent 100%)',
          }}
        />
      </div>

      {/* Mountain layer 2 - middle distance */}
      <div className="absolute inset-0">
        <div
          className="absolute bottom-0 left-0 right-0 h-[22vh] opacity-[0.12] clip-path-mountain-2"
          style={{
            background: 'linear-gradient(to top, #8A8582 0%, #989490 50%, transparent 100%)',
          }}
        />
      </div>

      {/* Mountain layer 1 - closest, most defined */}
      <div className="absolute inset-0">
        <div
          className="absolute bottom-0 left-0 right-0 h-[18vh] opacity-[0.18] clip-path-mountain-1"
          style={{
            background: 'linear-gradient(to top, #7A7572 0%, #888480 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Atmospheric fog layer */}
      <div className="absolute inset-0">
        <div
          className="absolute bottom-0 left-0 right-0 h-[35vh]"
          style={{
            background: 'linear-gradient(to top, rgba(243,240,234,0.6) 0%, rgba(243,240,234,0.3) 40%, transparent 100%)',
          }}
        />
      </div>

      {/* Subtle grain texture overlay */}
      <div className="absolute inset-0 grain-overlay opacity-[0.025] mix-blend-multiply" />

      {/* Very subtle atmospheric animation layer */}
      <div
        className="absolute inset-0 pointer-events-none animate-atmosphere-breathe"
        style={{
          background: 'radial-gradient(ellipse at 50% 80%, rgba(215,193,161,0.03) 0%, transparent 60%)',
        }}
      />

      {/* Minimal navigation header */}
      <div className="absolute top-0 left-0 right-0 z-20 px-8 py-6 flex items-center justify-between">
        <div className="text-lg tracking-tight font-display font-light text-[#1a1a1a]">
          Aks
        </div>
        <nav className="flex items-center gap-8">
          <Link href="/signup" className="text-sm font-light text-[#5C5C5C] group flex items-baseline gap-1.5 cursor-pointer">
            <span>New here?</span>
            <span className="text-[#1a1a1a] border-b border-[#1a1a1a]/30 pb-[1px] group-hover:border-[#1a1a1a] transition-colors">Create account</span>
          </Link>
        </nav>
      </div>

      {/* Content layer with reveal mask */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        <div
          ref={revealRef}
          className="reveal-mask relative w-full max-w-4xl mx-auto"
        >
          <div className="reveal-inner absolute inset-0 flex items-center justify-center px-8">
            <div className="bg-[#ECE7DF]/90 backdrop-blur-[1px] py-16 px-8 rounded-lg">
              <h1 className="text-[clamp(2rem,5vw,4.5rem)] leading-[1.15] tracking-tight font-display font-light text-[#1a1a1a] text-center max-w-3xl">
                What if the thing<br />
                <span className="font-serif italic font-normal text-[#A48763]">exhausting you</span>
                <br />
                could set you free?
              </h1>
            </div>
          </div>

          <div className="px-8 text-center py-16">
            <h1 className="text-[clamp(2rem,5vw,4.5rem)] leading-[1.15] tracking-tight font-display font-light text-[#5C5C5C]/60 text-center max-w-3xl">
              Tired of your screen<br />
              deciding <span className="text-[#A48763]">how</span> your day feels?
            </h1>
          </div>
        </div>

        {/* Subheadline */}
        <div className="px-8 text-center mt-8">
          <p className="text-lg font-light text-[#5C5C5C]/60 max-w-xl">
            Reclaim your attention. Design your digital environment around how you actually feel.
          </p>
        </div>

        {/* Scroll indicator from Uiverse.io */}
        <motion.div
          className="mt-16 flex flex-col items-center cursor-pointer"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <div className="scrolldown">
            <div className="chevrons">
              <div className="chevrondown"></div>
              <div className="chevrondown"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}