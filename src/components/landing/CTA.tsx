"use client";

import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { motion } from "framer-motion";
import { handleAuthAction } from "@/config/site";

const cinematicTransition = { duration: 0.8, ease: [0.16, 1, 0.3, 1] };

export default function CTA() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 40, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={cinematicTransition}
      id="solution" 
      className="py-24 px-6 bg-transparent text-center relative overflow-hidden flex flex-col items-center justify-center"
    >
      
      {/* 2. The Living Canvas Atmosphere - Ambient Breathing */}
      <motion.div 
        animate={{ scale: [0.9, 1.1, 0.9] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[600px] h-[600px] bg-green-400/10 dark:bg-[#9DDB2C]/10 blur-[120px] rounded-full pointer-events-none z-0"
      />

      {/* Abstract SVG Background Map/Network */}
      <div className="absolute inset-0 opacity-10 dark:opacity-20 pointer-events-none z-0">
        <svg className="w-full h-full text-[#5a8216] dark:text-[#9DDB2C]" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <path d="M 100,200 Q 200,100 300,200 T 500,200 T 700,200" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
          <path d="M 200,300 Q 300,200 400,300 T 600,300" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
          <circle cx="100" cy="200" r="4" fill="currentColor" className="animate-pulse" />
          <circle cx="300" cy="200" r="6" fill="currentColor" />
          <circle cx="500" cy="200" r="4" fill="currentColor" className="animate-pulse" />
          <circle cx="700" cy="200" r="8" fill="currentColor" />
          <circle cx="200" cy="300" r="5" fill="currentColor" />
          <circle cx="400" cy="300" r="7" fill="currentColor" className="animate-pulse" />
          <circle cx="600" cy="300" r="4" fill="currentColor" />
          <line x1="300" y1="200" x2="400" y2="300" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <line x1="500" y1="200" x2="600" y2="300" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFC] via-transparent to-[#FAFAFC] dark:from-[#0a0a0a] dark:via-transparent dark:to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAFC] via-transparent to-[#FAFAFC] dark:from-[#0a0a0a] dark:via-transparent dark:to-[#0a0a0a]" />
      </div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10 flex flex-col items-center">
        
        {/* 1. Typographic Restructuring - Avatar Pill */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur-md shadow-sm mb-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Joined by <span className="text-[#5a8216] dark:text-[#9DDB2C] font-bold">500+</span> Therapists & Patients
          </span>
        </div>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-black dark:text-[#f5f5f5] mb-6 leading-[1.1]">
          Ready to transform your <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-600 to-[#5a8216] dark:from-zinc-400 dark:to-[#9DDB2C]">
            communication
          </span>?
        </h2>
        
        <p className="text-lg md:text-2xl text-zinc-500 font-light px-2 max-w-2xl mx-auto">
          Take our free AI-powered speech assessment and discover your potential.
        </p>
        
        {/* 3. Magnetic Micro-Interactions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#"
            onClick={(e) => handleAuthAction(e, "register")}
            className="h-16 px-10 bg-black dark:bg-[#9DDB2C] text-white dark:text-black rounded-full text-lg font-medium shadow-xl transition-colors hover:bg-zinc-800 dark:hover:bg-[#8BC91F] flex items-center justify-center group"
          >
            Create Free Account
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="https://community.zlaqa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="h-16 px-10 bg-transparent border border-gray-200 dark:border-white/10 text-zinc-700 dark:text-[#f5f5f5] rounded-full text-lg font-medium hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors flex items-center justify-center"
          >
            <Users className="w-5 h-5 mr-2 text-[#5a8216] dark:text-[#9DDB2C]" />
            Join Community
          </motion.a>
        </div>
        
        {/* 4. The Microcopy "Pulse" */}
        <div className="flex flex-wrap items-center justify-center text-sm text-zinc-400 mt-8 tracking-widest uppercase font-semibold gap-1">
          <span className="relative flex h-2 w-2 mx-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5a8216] dark:bg-[#9DDB2C] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5a8216] dark:bg-[#9DDB2C]"></span>
          </span>
          <span>Record Your Audio</span>
          {/* <span>Let the Zlaqa AI Analyze</span> */}
          <span className="relative flex h-2 w-2 mx-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5a8216] dark:bg-[#9DDB2C] opacity-75" style={{ animationDelay: '0.5s' }}></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5a8216] dark:bg-[#9DDB2C]"></span>
          </span>
          <span>Get instant results</span>
        </div>
      </div>
    </motion.section>
  );
}
