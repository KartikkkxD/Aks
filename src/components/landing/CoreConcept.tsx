"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

const FadeInText = ({ 
  text, 
  delay = 0, 
  className = "", 
  blur = true 
}: { 
  text: React.ReactNode; 
  delay?: number; 
  className?: string;
  blur?: boolean;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: blur ? "blur(10px)" : "none" }}
      whileInView={{ opacity: 1, y: 0, filter: blur ? "blur(0px)" : "none" }}
      viewport={{ once: false, margin: "-10%" }}
      transition={{ duration: 1.2, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
      style={{ willChange: "transform, opacity, filter" }}
    >
      {text}
    </motion.div>
  );
};

// Section 2: Journal Fragments
const JournalFragments = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Floating speeds
  const y1 = useTransform(scrollYProgress, [0, 1], [300, -500]);
  const y2 = useTransform(scrollYProgress, [0, 1], [500, -300]);
  const y3 = useTransform(scrollYProgress, [0, 1], [200, -600]);
  
  const blur1 = useTransform(scrollYProgress, [0, 0.5, 1], [10, 0, 10]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  // Pre-compute filter as a MotionValue for GPU-optimized updates
  const filter1 = useTransform(blur1, (b) => `blur(${b}px)`);

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div style={{ y: y1, opacity, filter: filter1, willChange: "transform, opacity, filter" }} className="absolute top-[20%] left-[10%] max-w-xs md:max-w-sm">
         <div className="p-6 border border-[#5C5C5C]/10 bg-white/30 backdrop-blur-xl rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
            <p className="text-xs text-[#A48763] uppercase tracking-widest mb-3 font-medium">Oct 14, 09:42 AM</p>
            <p className="text-lg text-[#5C5C5C] font-light leading-relaxed">A fleeting thought about the city, how the noise fades when you finally decide to stop listening...</p>
         </div>
      </motion.div>

      <motion.div style={{ y: y2, opacity, willChange: "transform, opacity" }} className="absolute top-[60%] right-[10%] max-w-[200px] md:max-w-[280px]">
         <div className="p-5 border border-[#5C5C5C]/10 bg-white/20 backdrop-blur-md rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.02)]">
            <p className="text-[10px] text-[#A48763] uppercase tracking-widest mb-3 font-medium">Nov 02, 11:15 PM</p>
            <div className="w-full h-[2px] bg-[#5C5C5C]/10 rounded-full mb-3" />
            <div className="w-3/4 h-[2px] bg-[#5C5C5C]/10 rounded-full" />
         </div>
      </motion.div>

      <motion.div style={{ y: y3, opacity, willChange: "transform, opacity" }} className="absolute top-[30%] right-[25%] max-w-sm md:max-w-md">
         <div className="p-8 border border-[#5C5C5C]/5 bg-white/40 backdrop-blur-2xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
            <p className="text-xs text-[#A48763] uppercase tracking-widest mb-4 font-medium">Dec 01, 06:30 AM</p>
            <p className="text-2xl text-[#1a1a1a] font-light leading-snug">The quietest hours are the only ones where you can truly hear yourself.</p>
         </div>
      </motion.div>
    </div>
  );
};

// Section 3: Life Spaces
const LifeSpaces = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Extremely subtle, premium color shift mimicking emotional rooms
  const bgShift = useTransform(scrollYProgress, [0, 0.5, 1], ["#F3F0EA", "#EAE6DF", "#E2DCD3"]);
  
  // Crossfading words
  const op1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const op2 = useTransform(scrollYProgress, [0.2, 0.4, 0.5], [0, 1, 0]);
  const op3 = useTransform(scrollYProgress, [0.45, 0.65, 0.75], [0, 1, 0]);
  const op4 = useTransform(scrollYProgress, [0.7, 0.9, 1], [0, 1, 1]);

  return (
    <motion.section ref={ref} style={{ backgroundColor: bgShift }} className="relative w-full h-[400vh]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
         {/* Ambient soft glow that pulses/shifts */}
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-multiply opacity-40">
            <div className="w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-[#D7C1A1] rounded-full blur-[120px] opacity-20" />
         </div>

         <div className="relative z-10 text-center flex flex-col items-center w-full px-8">
            <p className="text-sm tracking-[0.3em] uppercase text-[#A48763] font-medium mb-16">Life Spaces</p>
            <div className="relative h-[120px] w-full flex items-center justify-center">
                <motion.h3 style={{ opacity: op1 }} className="absolute text-[clamp(3rem,8vw,6rem)] font-display font-light text-[#1a1a1a]">The Professional</motion.h3>
                <motion.h3 style={{ opacity: op2 }} className="absolute text-[clamp(3rem,8vw,6rem)] font-display font-light text-[#1a1a1a]">The Creative</motion.h3>
                <motion.h3 style={{ opacity: op3 }} className="absolute text-[clamp(3rem,8vw,6rem)] font-display font-light text-[#1a1a1a]">The Social</motion.h3>
                <motion.h3 style={{ opacity: op4 }} className="absolute text-[clamp(3rem,8vw,6rem)] font-display font-light text-[#1a1a1a] italic font-serif">The Private</motion.h3>
            </div>
            <p className="mt-16 text-xl font-light text-[#5C5C5C] max-w-lg leading-relaxed">
              Different rooms for different versions of you. No bleeding edges. Complete contextual isolation.
            </p>
         </div>
      </div>
    </motion.section>
  );
};

// Section 4: Behavioral Awareness
const BehavioralAwareness = () => {
  return (
    <section className="relative w-full bg-[#F3F0EA] py-[25vh]">
       <div className="max-w-6xl mx-auto px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
             <div className="order-2 lg:order-1">
                <FadeInText 
                  text="You repeat more than you realize."
                  className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.15] tracking-tight font-display font-light text-[#1a1a1a] mb-10"
                />
                <FadeInText 
                  delay={0.2}
                  text="Every open tab, every fragmented note, every ignored notification forms a pattern. Aks doesn't just store your data. It holds up a mirror to your habits."
                  className="text-xl text-[#5C5C5C] font-light leading-relaxed max-w-md"
                />
             </div>
             
             <div className="relative h-[500px] flex items-center justify-center order-1 lg:order-2">
                {/* Abstract pattern visualization - highly minimal */}
                <motion.div 
                  initial={{ opacity: 0, filter: "blur(20px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  viewport={{ once: false, margin: "-20%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  style={{ willChange: "transform, opacity, filter" }}
                  className="relative w-full max-w-[400px] aspect-square border border-[#5C5C5C]/10 rounded-full bg-white/20 backdrop-blur-md overflow-hidden flex items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.02)]"
                >
                   {/* Layered transparent circles indicating patterns */}
                   <div className="w-[60%] h-[60%] rounded-full border-[2px] border-[#A48763]/30 absolute translate-x-4 translate-y-4 mix-blend-multiply" />
                   <div className="w-[60%] h-[60%] rounded-full border-[1px] border-[#5C5C5C]/20 absolute -translate-x-4 -translate-y-4 mix-blend-multiply" />
                   <div className="w-[60%] h-[60%] rounded-full border-[1px] border-[#5C5C5C]/10 absolute translate-x-8 -translate-y-8 mix-blend-multiply" />
                   
                   <p className="relative z-10 text-xs tracking-[0.2em] uppercase text-[#A48763] font-medium bg-[#F3F0EA]/80 px-4 py-2 rounded-full backdrop-blur-md">Pattern Recognized</p>
                </motion.div>
             </div>
          </div>
       </div>
    </section>
  )
}

// Section 5: Closing
const Closing = () => {
  return (
    <section className="relative w-full min-h-[80vh] bg-[#F3F0EA] flex items-center justify-center pt-[10vh] pb-[20vh]">
      <div className="max-w-4xl mx-auto px-8 text-center flex flex-col items-center">
         <FadeInText 
            text="A calmer digital space."
            className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-tight font-display font-light text-[#5C5C5C]/50 mb-6"
         />
         <FadeInText 
            delay={0.2}
            text="Observe yourself honestly."
            className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-tight font-display font-light text-[#5C5C5C]/80 mb-6"
         />
         <FadeInText 
            delay={0.4}
            text="Technology should remember meaning."
            className="text-[clamp(3rem,6vw,5rem)] leading-[1.1] tracking-tight font-display font-light text-[#1a1a1a] mb-16"
         />

         <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.8 }}
         >
           <Link href="/signup" className="inline-block px-12 py-5 bg-[#1a1a1a] text-[#F3F0EA] text-sm tracking-wide font-light rounded-full hover:bg-[#A48763] hover:text-white transition-all duration-500 shadow-lg hover:shadow-xl hover:-translate-y-1">
             Enter Aks
           </Link>
         </motion.div>
      </div>
    </section>
  )
}

export const CoreConcept = () => {
  return (
    <div className="w-full bg-[#F3F0EA] relative z-10">
       {/* Section 1 — continues from MacBook bridge */}
       <section className="relative w-full pt-[10vh] pb-[30vh]">
         <div className="max-w-6xl mx-auto px-8 flex flex-col items-center justify-center text-center space-y-40">
           <FadeInText 
             text="You leave patterns everywhere."
             className="text-[clamp(3rem,7vw,6.5rem)] leading-[1.05] tracking-tight font-display font-light text-[#1a1a1a]"
           />
           <FadeInText 
             delay={0.15}
             text="Most people never notice them."
             className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-tight font-display font-light text-[#5C5C5C]/60"
           />
           <FadeInText 
             delay={0.3}
             text={<>The moments you forget <span className="italic font-serif text-[#A48763]">still shape you.</span></>}
             className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-tight font-display font-light text-[#5C5C5C]/40"
           />
         </div>
       </section>

       {/* Section 2: Memory / Reflection */}
       <section className="relative w-full h-[250vh] bg-[#F3F0EA]">
         <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Ambient diffusion */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#F3F0EA] via-transparent to-[#F3F0EA] z-20 pointer-events-none opacity-50" />
            
            <div className="relative z-10 text-center max-w-5xl px-8 mt-[-10vh]">
               <h3 className="text-[clamp(3rem,7vw,6rem)] leading-[1.05] tracking-tight font-display font-light text-[#1a1a1a]">
                 The moments you forget<br/>
                 <span className="italic font-serif text-[#A48763]">still shape you.</span>
               </h3>
            </div>

            <JournalFragments />
         </div>
       </section>

       <LifeSpaces />
       <BehavioralAwareness />
       <Closing />
    </div>
  );
};
