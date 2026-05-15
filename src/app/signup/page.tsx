"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Loader2 } from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [time, setTime] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const now = new Date();
    setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }));
  }, []);

  return (
    <div className="min-h-screen bg-[#F3F0EA] relative overflow-hidden font-sans selection:bg-[#A48763]/20">
      
      {/* Atmospheric Background (Continuation of CinematicHero) */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Setting sun */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-[10%] w-[80vw] max-w-[900px] h-[400px] rounded-full blur-[120px] opacity-[0.25]"
          style={{ background: 'radial-gradient(ellipse at center, #D7C1A1 0%, #C8AE88 40%, transparent 70%)' }}
        />
        
        {/* Mountains */}
        <div className="absolute bottom-0 left-0 right-0 h-[30vh] opacity-[0.06] clip-path-mountain-3" style={{ background: 'linear-gradient(to top, #9A9290 0%, #A8A19C 50%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-[22vh] opacity-[0.1] clip-path-mountain-2" style={{ background: 'linear-gradient(to top, #8A8582 0%, #989490 50%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-[15vh] opacity-[0.15] clip-path-mountain-1" style={{ background: 'linear-gradient(to top, #7A7572 0%, #888480 60%, transparent 100%)' }} />
        
        {/* Fog */}
        <div className="absolute bottom-0 left-0 right-0 h-[40vh]" style={{ background: 'linear-gradient(to top, rgba(243,240,234,0.8) 0%, rgba(243,240,234,0.2) 50%, transparent 100%)' }} />
        
        {/* Grain */}
        <div className="absolute inset-0 grain-overlay opacity-[0.03] mix-blend-multiply" />
      </div>

      {/* Top Navigation */}
      <nav className="absolute top-0 left-0 right-0 w-full px-8 py-8 flex justify-between items-center z-20">
        <Link href="/" className="text-xl tracking-tight font-display font-light text-[#1a1a1a]">
          Aks
        </Link>
      </nav>

      {/* Atmospheric Micro Details */}
      <div className="absolute left-8 top-1/3 -translate-y-1/2 z-10 hidden lg:block">
        <p className="text-[10px] uppercase tracking-widest text-[#5C5C5C]/40 mb-2">{time || "02:17 AM"}</p>
        <p className="text-xs font-light text-[#5C5C5C]/40 max-w-[120px] leading-relaxed">
          The beginning<br/>is always<br/>quiet.
        </p>
      </div>

      <div className="absolute right-12 top-1/4 z-10 hidden lg:block">
        <p className="font-serif italic text-lg text-[#5C5C5C]/30 max-w-[200px] leading-relaxed transform -rotate-2">
          Make space.<br/>For what<br/>actually matters.
        </p>
      </div>

      <div className="absolute right-8 bottom-1/3 z-10 hidden lg:flex flex-col gap-4 text-[10px] text-[#5C5C5C]/30">
        <span className="text-[#1a1a1a]">01</span>
        <span>02</span>
        <span>03</span>
      </div>

      <div className="absolute left-8 bottom-12 z-10 hidden lg:block text-xs font-light text-[#5C5C5C]/40 leading-relaxed">
        <span className="inline-block w-2 h-2 rounded-full bg-[#5C5C5C]/20 mr-2" />
        Journal Fragment<br/>
        Beginnings<br/><br/>
        We only find peace<br/>when we stop performing.
      </div>

      {/* Main Content */}
      <main className="relative z-20 w-full min-h-screen flex flex-col items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[380px] flex flex-col items-center"
        >
          {/* Subtle star icon */}
          <div className="mb-8 text-[#A48763] opacity-60">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L12 22M2 12L22 12M4.92893 4.92893L19.0711 19.0711M4.92893 19.0711L19.0711 4.92893" stroke="currentColor" strokeWidth="0.5"/>
            </svg>
          </div>

          <h1 className="text-4xl md:text-5xl font-display font-light text-[#121212] tracking-tight mb-4 text-center">
            A quieter space<br/>is waiting.
          </h1>
          <p className="text-sm font-light text-[#5C5C5C] mb-12 text-center">
            Design your environment around how you actually feel.
          </p>

          <form className="w-full space-y-6" onSubmit={(e) => { 
            e.preventDefault(); 
            setIsLoading(true);
            setTimeout(() => router.push('/onboarding'), 1500);
          }}>
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-[#5C5C5C] font-medium ml-1">Name</label>
              <input 
                type="text" 
                placeholder="How should we call you?"
                className="w-full bg-transparent border border-[#5C5C5C]/20 rounded-lg px-4 py-3.5 text-sm font-light text-[#121212] placeholder:text-[#5C5C5C]/40 focus:outline-none focus:border-[#A48763]/50 transition-colors"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-[#5C5C5C] font-medium ml-1">Email</label>
              <input 
                type="email" 
                placeholder="you@domain.com"
                className="w-full bg-transparent border border-[#5C5C5C]/20 rounded-lg px-4 py-3.5 text-sm font-light text-[#121212] placeholder:text-[#5C5C5C]/40 focus:outline-none focus:border-[#A48763]/50 transition-colors"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-[#5C5C5C] font-medium ml-1">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Create a password"
                  className="w-full bg-transparent border border-[#5C5C5C]/20 rounded-lg px-4 py-3.5 text-sm font-light text-[#121212] placeholder:text-[#5C5C5C]/40 focus:outline-none focus:border-[#A48763]/50 transition-colors"
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5C5C5C]/50 hover:text-[#121212] transition-colors"
                >
                  {showPassword ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#363432] hover:bg-[#2A2826] text-[#F3F0EA] rounded-lg py-4 text-sm font-light transition-colors flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin opacity-70" />
                    Preparing space...
                  </span>
                ) : (
                  <>
                    Begin honestly
                    <span className="group-hover:translate-x-1 transition-transform opacity-70">→</span>
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-10 flex flex-col items-center gap-2 text-[#5C5C5C]/50 text-[11px] font-light">
            <Lock size={12} strokeWidth={1.5} />
            <p className="text-center">
              Your data stays private.<br/>
              Always has. Always will.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
