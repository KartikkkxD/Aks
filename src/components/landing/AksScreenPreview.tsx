"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

type Props = {
  progress: MotionValue<number>;
};

/** Live miniature Aks environment — dashboard fragments, not a static mockup */
export function AksScreenPreview({ progress }: Props) {
  const opacity = useTransform(progress, [0, 0.2, 0.42, 0.58], [0.55, 1, 0.85, 0]);
  const blur = useTransform(progress, [0.35, 0.58], [0, 14]);
  const y = useTransform(progress, [0, 0.45], [12, -8]);
  const scale = useTransform(progress, [0, 0.45], [0.98, 1.02]);

  const filter = useTransform(blur, (b) => `blur(${b}px) translateZ(0)`);

  return (
    <motion.div
      style={{ opacity, filter, y, scale }}
      className="absolute inset-0 z-[1] overflow-hidden pointer-events-none"
      aria-hidden
    >
      {/* Ambient warmth */}
      <motion.div
        animate={{ opacity: [0.35, 0.5, 0.35], scale: [1, 1.04, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/4 top-[15%] w-[55%] h-[45%] -translate-x-1/2 rounded-full blur-[48px]"
        style={{
          background:
            "radial-gradient(ellipse at center, #D7C1A1 0%, transparent 70%)",
        }}
      />
      <motion.div
        animate={{ opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute right-[10%] bottom-[20%] w-[40%] h-[35%] rounded-full blur-[40px]"
        style={{
          background:
            "radial-gradient(ellipse at center, #E6DED1 0%, transparent 70%)",
        }}
      />

      <motion.div
        animate={{ opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute inset-0 grain-overlay mix-blend-multiply"
      />

      {/* Mini shell — mirrors dashboard editorial layout */}
      <motion.div
        animate={{ opacity: [0.92, 1, 0.92] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 flex"
      >
        {/* Sidebar */}
        <motion.div className="w-[18%] h-full border-r border-[#5C5C5C]/[0.06] flex flex-col justify-between py-[10%] pl-[8%] pr-[4%]">
          <span className="text-[7px] font-display font-light text-[#1a1a1a] tracking-tight">
            Aks
          </span>
          <motion.div
            animate={{ opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="flex flex-col gap-[6px]"
          >
            {["Home", "Professional", "Creative", "Private"].map((s, i) => (
              <span
                key={s}
                className={`text-[4px] font-light ${i === 0 ? "text-[#121212]" : "text-[#5C5C5C]/35"}`}
              >
                {s}
              </span>
            ))}
          </motion.div>
          <span className="text-[3px] uppercase tracking-widest text-[#5C5C5C]/25">
            10:42 PM
          </span>
        </motion.div>

        {/* Main fragments */}
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="flex-1 p-[8%] flex flex-col gap-[6%]"
        >
          <div>
            <div className="h-[3px] w-[45%] bg-[#121212]/8 rounded-full mb-[4px]" />
            <motion.div
              animate={{ opacity: [0.5, 0.75, 0.5] }}
              transition={{ duration: 7, repeat: Infinity }}
              className="h-[5px] w-[70%] bg-[#121212]/12 rounded-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-[5%] flex-1">
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 8, repeat: Infinity, delay: 0.5 }}
              className="col-span-2 rounded-lg bg-white/50 backdrop-blur-md border border-white/50 p-[6%] shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
            >
              <p className="text-[3px] uppercase tracking-[0.2em] text-[#A48763] font-medium mb-[5px]">
                From 18 days ago
              </p>
              <p className="text-[5px] font-light text-[#121212] leading-relaxed">
                I keep thinking about how much time I spend preparing to do the
                work instead of just doing it.
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 2, 0] }}
              transition={{ duration: 10, repeat: Infinity, delay: 1 }}
              className="rounded-lg bg-white/40 backdrop-blur-sm border border-white/40 p-[5%] shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
            >
              <p className="text-[2.5px] uppercase tracking-widest text-[#5C5C5C]/50 mb-[4px]">
                Observation
              </p>
              <p className="text-[4px] font-light text-[#121212] leading-snug">
                You write more honestly after midnight.
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -1.5, 0] }}
              transition={{ duration: 11, repeat: Infinity, delay: 1.5 }}
              className="rounded-lg bg-white/35 backdrop-blur-sm border border-white/35 p-[5%]"
            >
              <p className="text-[2.5px] uppercase tracking-widest text-[#5C5C5C]/45 mb-[5px]">
                Atmosphere
              </p>
              <motion.div
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="flex gap-[3px] flex-wrap"
              >
                {["restless", "clearer"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[3px] px-[4px] py-[2px] rounded-full border border-[#5C5C5C]/10 text-[#5C5C5C]/70"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating journal shard */}
      <motion.div
        animate={{ y: [0, -4, 0], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[6%] top-[22%] max-w-[38%] rounded-md bg-white/45 backdrop-blur-lg border border-white/50 p-[4%] shadow-[0_6px_24px_rgba(0,0,0,0.04)]"
      >
        <p className="text-[2.5px] uppercase tracking-widest text-[#A48763] mb-[3px]">
          Nov 02
        </p>
        <p className="text-[3.5px] font-light text-[#5C5C5C] leading-relaxed italic font-serif">
          The quietest hours are the only ones where you can truly hear yourself.
        </p>
      </motion.div>
    </motion.div>
  );
}
