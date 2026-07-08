"use client";

import { motion, useInView, animate } from "framer-motion";
import { Cpu, Target, FileCheck2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function AnimatedScore() {
  const nodeRef = useRef<HTMLDivElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (inView) {
      animate(0, 84, {
        duration: 2,
        onUpdate: (v) => setScore(Math.round(v)),
      });
    }
  }, [inView]);

  return (
    <div className="flex items-center gap-6" ref={nodeRef}>
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Background Circle */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-[#111111]/10 dark:text-[#F8F9FA]/10" />
        </svg>
        {/* Progress Circle (Circumference ~283) */}
        <motion.svg 
          className="absolute inset-0 w-full h-full -rotate-90" 
          viewBox="0 0 100 100"
          initial={{ strokeDasharray: 283, strokeDashoffset: 283 }}
          animate={inView ? { strokeDashoffset: 283 - (283 * 84) / 100 } : {}}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        >
          <circle cx="50" cy="50" r="45" fill="none" stroke="#82C317" strokeWidth="8" strokeLinecap="round" />
        </motion.svg>
        <div className="text-3xl font-bold tracking-tighter">{score}</div>
      </div>
      <div className="pb-2">
        <div className="text-xs data-label text-[#111111]/50 dark:text-[#F8F9FA]/50">Score</div>
        <motion.div 
          className="text-sm font-semibold text-[#3b82f6]"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
        >
          Good
        </motion.div>
      </div>
    </div>
  );
}

export default function FeatureGrid() {
  const cardVariants = {
    hidden: { opacity: 0, y: 100, z: -200, rotateX: -30, scale: 0.9 },
    show: {
      opacity: 1, y: 0, z: 0, rotateX: 0, scale: 1,
      transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 mb-40 relative z-20">
      <div className="mb-16">
        <p className="data-label text-[#82C317] text-xs font-bold mb-3">01 // The Engine</p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Core Capabilities</h2>
      </div>

      <div style={{ perspective: 1200, transformStyle: "preserve-3d" }}>
        <div className="bento-grid">
          
          {/* Big Hero Feature */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10% 0px" }}
            className="bento-item rounded-3xl p-10 col-span-12 md:col-span-8 flex flex-col justify-between overflow-hidden relative group"
          >
            <div className="relative z-10 max-w-md">
              <div className="w-12 h-12 rounded-full bg-[#111111] text-[#F8F9FA] dark:bg-[#F8F9FA] dark:text-[#111111] flex items-center justify-center mb-8">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Syllable-Level Analysis</h3>
              <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 leading-relaxed mb-6">
                ZLAQA&apos;s hybrid AI processes audio in under 30 seconds, detecting repetitions, prolongations, blocks, and interjections with pinpoint, syllable-level accuracy.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#111111]/10 dark:border-[#F8F9FA]/10 text-xs font-medium bg-[#111111]/5 dark:bg-[#F8F9FA]/5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#82C317]" />
                Zlaqa AI-Powered Processing
              </div>
            </div>

            {/* Animated Audio Waveform Background */}
            <div className="absolute right-0 bottom-0 w-3/4 h-full flex items-end gap-2 p-10 opacity-10 dark:opacity-20 pointer-events-none text-[#111111] dark:text-[#F8F9FA] justify-end">
              {[12, 24, 10, 32, 20, 12, 28, 16, 40, 20, 14, 24].map((h, i) => (
                <div 
                  key={i} 
                  className="w-1.5 bg-current rounded-full wave-bar" 
                  style={{ height: `${h / 4}rem`, animationDelay: `${i * 0.1}s` }} 
                />
              ))}
            </div>

            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-[#82C317]/5 rounded-full blur-3xl group-hover:bg-[#82C317]/10 transition-colors duration-700 pointer-events-none" />
          </motion.div>

          {/* Secondary Feature */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ delay: 0.1 }}
            className="bento-item rounded-3xl p-10 col-span-12 md:col-span-4 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-full border border-[#111111]/20 dark:border-[#F8F9FA]/20 flex items-center justify-center mb-8">
                <Target className="w-4 h-4" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Targeted Practice</h3>
              <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 text-sm leading-relaxed mb-6">
                Dynamically generated exercises focused exclusively on the specific phonetic sounds and syllables you struggle with.
              </p>
            </div>
            <div className="w-full bg-[#F8F9FA] dark:bg-[#0a0a0a] border border-[#111111]/5 dark:border-[#F8F9FA]/5 rounded-xl p-4">
              <p className="text-xs text-[#111111]/50 dark:text-[#F8F9FA]/50 mb-2 data-label">AI Output</p>
              <p className="text-sm font-medium italic typing-cursor h-10 flex items-center">
                <span>&quot;The </span><span className="syb !bg-[#9DDB2C]/30 !text-inherit">k</span><span>ing&apos;s </span><span className="syb !bg-[#9DDB2C]/30 !text-inherit">k</span><span>ite flew high.&quot;</span>
              </p>
            </div>
          </motion.div>

          {/* Third Feature */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ delay: 0.2 }}
            className="bento-item rounded-3xl p-10 col-span-12 md:col-span-5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl font-bold mb-3">Fluency Scoring</h3>
              <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 text-sm leading-relaxed mb-8">
                A proprietary 0-100 scale providing instant severity classification across four distinct clinical bands.
              </p>
            </div>
            <AnimatedScore />
          </motion.div>

          {/* Fourth Feature */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ delay: 0.3 }}
            className="bento-item rounded-3xl p-10 col-span-12 md:col-span-7 relative overflow-hidden group"
          >
            <div className="relative z-10 max-w-sm">
              <h3 className="text-2xl font-bold mb-3">Full History & Reports</h3>
              <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 text-sm leading-relaxed">
                Export beautifully formatted PDF reports for any session. Track longitudinal progress through intuitive visual dashboards.
              </p>
            </div>
            
            <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-56 h-64 bg-white dark:bg-[#1a1a1a] rounded-xl border border-[#111111]/10 dark:border-[#F8F9FA]/10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] p-5 hidden md:flex flex-col gap-3 transform rotate-3 group-hover:rotate-0 transition-transform duration-500">
              {/* Report Header */}
              <div className="flex items-center justify-between border-b border-[#111111]/5 dark:border-[#F8F9FA]/5 pb-2">
                <div className="text-[8px] font-bold tracking-widest text-[#111111]/40 dark:text-[#F8F9FA]/40 uppercase">
                  Clinical Report
                </div>
                <FileCheck2 className="w-3 h-3 text-[#82C317]" />
              </div>

              {/* Faux Title */}
              <div className="w-3/4 h-2.5 bg-[#111111]/20 dark:bg-[#F8F9FA]/20 rounded-sm" />
              <div className="w-1/2 h-1.5 bg-[#111111]/10 dark:bg-[#F8F9FA]/10 rounded-sm mb-2" />

              {/* Mini CFA Matrix */}
              <div className="bg-[#F8F9FA] dark:bg-[#0a0a0a] rounded border border-[#111111]/5 dark:border-[#F8F9FA]/5 p-2 space-y-1.5">
                <div className="flex justify-between items-center">
                  <div className="w-12 h-1.5 bg-[#111111]/10 dark:bg-[#F8F9FA]/10 rounded-sm" />
                  <div className="w-4 h-1.5 bg-[#82C317]/80 rounded-sm" />
                </div>
                <div className="flex justify-between items-center">
                  <div className="w-16 h-1.5 bg-[#111111]/10 dark:bg-[#F8F9FA]/10 rounded-sm" />
                  <div className="w-4 h-1.5 bg-[#82C317]/80 rounded-sm" />
                </div>
                <div className="flex justify-between items-center">
                  <div className="w-10 h-1.5 bg-[#111111]/10 dark:bg-[#F8F9FA]/10 rounded-sm" />
                  <div className="w-4 h-1.5 bg-[#82C317]/80 rounded-sm" />
                </div>
              </div>

              {/* Report Content */}
              <div className="space-y-1.5 mt-1">
                <div className="w-full h-1 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 rounded-sm" />
                <div className="w-full h-1 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 rounded-sm" />
                <div className="w-5/6 h-1 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 rounded-sm" />
                <div className="w-4/6 h-1 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 rounded-sm" />
              </div>

              {/* Verified Stamp */}
              <div className="mt-auto self-end inline-flex items-center gap-1 px-2 py-1 bg-[#82C317]/10 border border-[#82C317]/20 rounded text-[7px] font-bold text-[#82C317] uppercase tracking-wider">
                <div className="w-1 h-1 rounded-full bg-[#82C317] animate-pulse" />
                Verified
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
