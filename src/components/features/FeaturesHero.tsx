"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FeaturesHero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="max-w-7xl mx-auto px-6 mb-32 pt-16 md:pt-24 text-center relative">
      {/* BACKGROUND EFFECTS */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none" id="data-pulse-bg">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#dcfce7] dark:bg-[#dcfce7]/10 rounded-full blur-[120px] opacity-30 dark:opacity-20 animate-blob-float" />
        <div 
          className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] bg-[#e2e8f0] dark:bg-[#e2e8f0]/10 rounded-full blur-[120px] opacity-20 dark:opacity-15 animate-blob-float" 
          style={{ animationDirection: "reverse", animationDuration: "30s" }} 
        />
        <div 
          className="absolute bottom-[-20%] left-[20%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] bg-[#dcfce7] dark:bg-[#dcfce7]/10 rounded-full blur-[150px] opacity-30 dark:opacity-20 animate-blob-float" 
          style={{ animationDuration: "20s" }} 
        />
        
        {/* The "Grid-of-Logic" Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.06] dark:opacity-0" 
          style={{ 
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v1H0V0zm0 40h1V0h-1v40z' fill='%23111111' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E\")",
            maskImage: "radial-gradient(circle at center, black, transparent 80%)",
            WebkitMaskImage: "radial-gradient(circle at center, black, transparent 80%)"
          }} 
        />
        <div 
          className="absolute inset-0 opacity-0 dark:opacity-[0.08]" 
          style={{ 
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v1H0V0zm0 40h1V0h-1v40z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E\")",
            maskImage: "radial-gradient(circle at center, black, transparent 80%)",
            WebkitMaskImage: "radial-gradient(circle at center, black, transparent 80%)"
          }} 
        />
      </div>

      <motion.div variants={containerVariants} initial="hidden" animate="show">
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter leading-[1.05] mb-8 max-w-5xl mx-auto drop-shadow-[0_15px_15px_rgba(0,0,0,0.05)] dark:drop-shadow-[0_15px_15px_rgba(255,255,255,0.05)]"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#111111] to-[#444444] dark:from-[#ffffff] dark:to-[#aaaaaa]">
            AI that listens.
          </span><br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#111111] to-[#6b6b6b] dark:from-[#F8F9FA] dark:to-[#888888]">
            Science that helps.
          </span>
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-[#111111]/70 dark:text-[#F8F9FA]/60 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
        >
          A syllable-level hybrid speech therapy platform delivering real-time clinical diagnostics with <span className="font-medium text-[#111111] dark:text-[#F8F9FA]">~96% analytical accuracy.</span>
        </motion.p>

        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <Link
            href="#"
            className="w-full sm:w-auto px-8 py-4 bg-[#111111] text-[#F8F9FA] dark:bg-[#F8F9FA] dark:text-[#111111] font-medium rounded-full transition-transform duration-200 hover:bg-[#82C317] hover:text-[#111111] dark:hover:bg-[#82C317] dark:hover:text-[#111111] shadow-lg shadow-[#111111]/10 flex items-center justify-center"
          >
            Get Started Free
          </Link>
          <a
            href="mailto:hello@zlaqa.com"
            className="group w-full sm:w-auto px-8 py-4 bg-transparent border border-[#111111]/20 dark:border-[#F8F9FA]/20 text-[#111111] dark:text-[#F8F9FA] font-medium rounded-full transition-all duration-200 hover:border-[#111111] dark:hover:border-[#F8F9FA] flex items-center justify-center gap-2 backdrop-blur-sm hover:bg-white/50 dark:hover:bg-white/5"
          >
            <span className="w-2 h-2 rounded-full bg-[#82C317] group-hover:animate-pulse" />
            Request Demo
          </a>
        </motion.div>

        {/* Live Status Widget */}
        <motion.div variants={itemVariants} className="flex items-center justify-center mx-auto mt-8 mb-4">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#111111]/5 dark:bg-[#F8F9FA]/5 border border-[#111111]/10 dark:border-[#F8F9FA]/10 shadow-sm backdrop-blur-sm">
            {/* Mini Waveform */}
            <div className="flex items-center gap-[2px] h-3 w-4 justify-center overflow-hidden">
              <div className="w-[2px] bg-[#82C317] rounded-full h-full waveform-bar-bounce" style={{ animationDelay: "0s" }} />
              <div className="w-[2px] bg-[#82C317] rounded-full h-full waveform-bar-bounce" style={{ animationDelay: "0.3s" }} />
              <div className="w-[2px] bg-[#82C317] rounded-full h-full waveform-bar-bounce" style={{ animationDelay: "0.15s" }} />
              <div className="w-[2px] bg-[#82C317] rounded-full h-full waveform-bar-bounce" style={{ animationDelay: "0.45s" }} />
            </div>
            <div className="h-3 w-px bg-[#111111]/20 dark:bg-[#F8F9FA]/20" />
            <span className="text-xs font-mono font-medium text-[#111111]/80 dark:text-[#F8F9FA]/80 tracking-tight">
              Listening for syllables...
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
