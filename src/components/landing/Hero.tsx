"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mic } from "lucide-react";
import { useState, useEffect } from "react";
import { handleAuthAction } from "@/config/site";

const defaultBars = Array.from({ length: 160 }).map((_, i) => {
  const pos = i / 160;
  const wave = Math.sin(pos * Math.PI * 18) * 12 + Math.cos(pos * Math.PI * 36) * 8 + Math.sin(pos * Math.PI * 72) * 4;
  const baseHeight = Math.max(10, 35 + wave);

  return {
    id: i,
    height: baseHeight,
    opacity: Math.max(0.4, 0.95 - (Math.abs(i - 80) / 80) * 0.4)
  };
});

export default function Hero() {
  const [isHoveringMic, setIsHoveringMic] = useState(false);
  const [totalBars, setTotalBars] = useState(160);
  const [bars, setBars] = useState<any[]>(defaultBars);

  
  // Cinematic luxury easing
  const cinematicTransition = { duration: 1.2, ease: [0.16, 1, 0.3, 1] };

  useEffect(() => {
    const barsCount = window.innerWidth < 768 ? 80 : 160;
    setTotalBars(barsCount);

    const generatedBars = Array.from({ length: barsCount }).map((_, i) => {
      const pos = i / barsCount;
      const wave = Math.sin(pos * Math.PI * 18) * 12 + Math.cos(pos * Math.PI * 36) * 8 + Math.sin(pos * Math.PI * 72) * 4;
      const baseHeight = Math.max(10, 32 + wave + Math.random() * 12);
      const height = isHoveringMic ? Math.min(100, baseHeight * (1.2 + Math.random() * 0.4)) : baseHeight;

      return {
        id: i,
        height,
        opacity: Math.max(0.4, 0.95 - (Math.abs(i - barsCount / 2) / (barsCount / 2)) * 0.4)
      };
    });
    setBars(generatedBars);
  }, [isHoveringMic]);


  return (
    <section 
      className="relative flex flex-col justify-between overflow-hidden h-[88dvh] md:h-[100dvh]"
    >
      {/* Navbar Spacer */}
      <div className="h-14 md:h-24 w-full shrink-0" />

      <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto px-6 text-center z-20 relative min-h-0 pt-2 md:pt-8">
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ ...cinematicTransition, delay: 0.1 }}
          className="hero-title text-[2.65rem] xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-zinc-900 dark:text-[#f5f5f5] mb-2.5 md:mb-5 leading-[1.1]"
        >
          Zero-Barrier <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-l from-zinc-400 to-black dark:from-[#9DDB2C] dark:to-[#f5f5f5]">
            Speech Intelligence Platform.
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ ...cinematicTransition, delay: 0.3 }}
          className="hero-subtitle text-sm sm:text-base md:text-lg lg:text-xl text-zinc-500 max-w-2xl mx-auto mb-4 md:mb-8 leading-relaxed font-light tracking-wide"
        >
          AI-powered speech therapy that adapts to every voice. Real-time analysis, personalized insights, and continuous care.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ ...cinematicTransition, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <a
            href="#"
            onClick={(e) => handleAuthAction(e, "login")}
            className="flex items-center justify-center w-full sm:w-auto px-5 py-3 md:px-8 md:py-4 bg-zinc-900 dark:bg-[#9DDB2C] text-white dark:text-zinc-900 rounded-full font-medium hover:bg-zinc-800 dark:hover:bg-[#8BC91F] transition-all duration-500 group shadow-lg shadow-black/5 hover:shadow-[0_0_40px_-10px_rgba(157,219,44,0.4)] text-xs sm:text-sm md:text-base"
          >
            Take Free Speech Test
            <ArrowRight className="ml-2 md:ml-3 w-4 h-4 transition-transform duration-500 group-hover:translate-x-2" />
          </a>
          <a
            href="https://community.zlaqa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full sm:w-auto px-5 py-3 md:px-8 md:py-4 border border-zinc-200 dark:border-zinc-800/50 bg-white/50 dark:bg-[#111111]/50 backdrop-blur-xl text-zinc-600 dark:text-[#a1a1aa] rounded-full font-medium hover:bg-zinc-50 dark:hover:bg-[#1a1a1a] hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-500 group shadow-lg shadow-black/5 text-xs sm:text-sm md:text-base"
          >
            Join Community
          </a>
        </motion.div>
      </div>

      {/* Waveform */}
      <div
        className="relative w-full h-16 md:h-28 shrink-0 flex items-center justify-between px-2 gap-[1px] md:gap-1"
      >
        <div className="contents">
          {bars.map((bar) => {
            const animClass = `wave-bar-voice-${(bar.id % 3) + 1}`;
            return (
              <div
                key={bar.id}
                className={`flex-1 rounded-full min-w-[1px] max-w-[3px] md:max-w-[4px] transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${animClass}`}
                style={{
                  height: `${bar.height}%`,
                  backgroundColor: bar.id < totalBars / 2 ? "var(--brand-gray)" : "var(--brand-green)",
                  opacity: bar.opacity,
                  animationDelay: `${bar.id * 0.04}s`,
                  animationDuration: isHoveringMic ? "0.8s" : `${1.4 + (bar.id % 3) * 0.2}s`,
                  boxShadow: isHoveringMic ? "0 0 15px rgba(157,219,44,0.4)" : "none",
                }}
              />
            );
          })}
        </div>

        <a
          href="#"
          onClick={(e) => handleAuthAction(e, "login")}
          onMouseEnter={() => setIsHoveringMic(true)}
          onMouseLeave={() => setIsHoveringMic(false)}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/80 dark:bg-[#0A0A0A]/80 backdrop-blur-2xl shadow-2xl rounded-full p-4 border border-zinc-200/50 dark:border-white/5 ring-1 ring-black/5 z-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
            isHoveringMic ? "shadow-[0_20px_60px_-15px_rgba(157,219,44,0.4)] border-[#9DDB2C]/30 scale-105" : "scale-100"
          }`}
        >
          <Mic className="w-6 h-6 md:w-8 md:h-8 text-[#9DDB2C]" />
        </a>
      </div>
    </section>
  );
}
