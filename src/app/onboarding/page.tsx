"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const questions = [
  {
    id: "intro",
    type: "message",
    headline: "Let's understand things honestly.",
    subtext: "There are no right answers.",
  },
  {
    id: "q1",
    type: "single",
    headline: "How does your day usually begin?",
    options: [
      "In a rush",
      "Checking notifications",
      "Quietly",
      "Already behind"
    ]
  },
  {
    id: "q2",
    type: "single",
    headline: "What usually pulls you away from yourself?",
    options: [
      "The noise of others",
      "Anxious overthinking",
      "Obsessive focus",
      "The need to escape"
    ]
  },
  {
    id: "q3",
    type: "single",
    headline: "What do you return to when things feel unclear?",
    options: [
      "Music",
      "A walk",
      "Distraction",
      "Journaling"
    ]
  },
  {
    id: "q4",
    type: "multi",
    headline: "Which of these patterns feel familiar right now?",
    options: [
      "doomscrolling",
      "late-night overthinking",
      "impulsive tab switching",
      "journaling occasionally",
      "nicotine",
      "weed",
      "deep work bursts",
      "disappearing socially",
      "obsessive focus phases",
      "avoiding difficult thoughts"
    ]
  },
  {
    id: "outro",
    type: "message",
    headline: "We'll begin observing gently.",
    subtext: "Your space is ready.",
  }
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, any>>({});
  const [time, setTime] = useState("");
  const router = useRouter();

  useEffect(() => {
    const now = new Date();
    setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }));
  }, []);

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(s => s + 1);
    } else {
      router.push('/dashboard');
    }
  };

  const currentQ = questions[step];

  // Auto-advance for intro/outro
  useEffect(() => {
    if (currentQ.type === "message") {
      const timer = setTimeout(handleNext, 3500);
      return () => clearTimeout(timer);
    }
  }, [step, currentQ.type]);

  const toggleMulti = (opt: string) => {
    const current = selections[currentQ.id] || [];
    if (current.includes(opt)) {
      setSelections({ ...selections, [currentQ.id]: current.filter((i: string) => i !== opt) });
    } else {
      setSelections({ ...selections, [currentQ.id]: [...current, opt] });
    }
  };

  const selectSingle = (opt: string) => {
    setSelections({ ...selections, [currentQ.id]: opt });
    // Slight delay before moving to next for smoothness
    setTimeout(handleNext, 800);
  };

  return (
    <div className="min-h-screen bg-[#F3F0EA] relative overflow-hidden font-sans selection:bg-[#A48763]/20 flex items-center justify-center">
      
      {/* Atmospheric Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-[10%] w-[80vw] max-w-[900px] h-[400px] rounded-full blur-[120px] opacity-[0.25]"
          style={{ background: 'radial-gradient(ellipse at center, #D7C1A1 0%, #C8AE88 40%, transparent 70%)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-[30vh] opacity-[0.06] clip-path-mountain-3" style={{ background: 'linear-gradient(to top, #9A9290 0%, #A8A19C 50%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-[22vh] opacity-[0.1] clip-path-mountain-2" style={{ background: 'linear-gradient(to top, #8A8582 0%, #989490 50%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-[15vh] opacity-[0.15] clip-path-mountain-1" style={{ background: 'linear-gradient(to top, #7A7572 0%, #888480 60%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-[40vh]" style={{ background: 'linear-gradient(to top, rgba(243,240,234,0.8) 0%, rgba(243,240,234,0.2) 50%, transparent 100%)' }} />
        <div className="absolute inset-0 grain-overlay opacity-[0.03] mix-blend-multiply" />
      </div>

      {/* Atmospheric Micro Details */}
      <div className="absolute left-8 top-1/3 -translate-y-1/2 z-10 hidden lg:block opacity-40">
        <p className="text-[10px] uppercase tracking-widest text-[#5C5C5C] mb-2">{time}</p>
        <p className="text-xs font-light text-[#5C5C5C] max-w-[120px] leading-relaxed transition-opacity duration-1000">
          {step === 1 && "felt distant today"}
          {step === 2 && "kept thinking about it"}
          {step === 3 && "clarity comes quietly"}
        </p>
      </div>

      <main className="relative z-20 w-full max-w-3xl px-6 flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -15, filter: "blur(8px)" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex flex-col items-center text-center"
          >
            <h2 className={`text-3xl md:text-4xl lg:text-5xl font-display font-light text-[#121212] tracking-tight leading-tight ${currentQ.type === 'message' ? '' : 'mb-12'}`}>
              {currentQ.headline}
            </h2>

            {currentQ.subtext && (
              <p className="text-lg font-light text-[#5C5C5C] mt-6">
                {currentQ.subtext}
              </p>
            )}

            {currentQ.type === "single" && (
              <div className="flex flex-col gap-4 w-full max-w-sm">
                {currentQ.options?.map((opt) => {
                  const isSelected = selections[currentQ.id] === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => selectSingle(opt)}
                      className={`py-4 px-6 rounded-2xl text-[15px] font-light transition-all duration-700 flex items-center justify-center border ${
                        isSelected 
                          ? "bg-[#A48763]/10 border-[#A48763]/30 text-[#1a1a1a]" 
                          : "bg-transparent border-[#5C5C5C]/15 text-[#5C5C5C] hover:bg-[#5C5C5C]/5 hover:border-[#5C5C5C]/30"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {currentQ.type === "multi" && (
              <div className="flex flex-col items-center w-full">
                <div className="flex flex-wrap justify-center gap-3 w-full max-w-2xl mb-16">
                  {currentQ.options?.map((opt) => {
                    const isSelected = (selections[currentQ.id] || []).includes(opt);
                    return (
                      <button
                        key={opt}
                        onClick={() => toggleMulti(opt)}
                        className={`py-3 px-6 rounded-full text-sm font-light transition-all duration-500 border ${
                          isSelected 
                            ? "bg-[#A48763]/10 border-[#A48763]/30 text-[#1a1a1a] shadow-[0_0_15px_rgba(164,135,99,0.05)]" 
                            : "bg-transparent border-[#5C5C5C]/15 text-[#5C5C5C] hover:bg-[#5C5C5C]/5"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: (selections[currentQ.id] || []).length > 0 ? 1 : 0 }}
                  className="h-10"
                >
                  <button 
                    onClick={handleNext}
                    className="text-sm font-light text-[#1a1a1a] border-b border-[#1a1a1a]/30 pb-1 hover:border-[#1a1a1a] transition-colors"
                  >
                    Continue
                  </button>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}
