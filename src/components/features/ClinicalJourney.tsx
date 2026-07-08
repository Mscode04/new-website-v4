"use client";

import { motion } from "framer-motion";
import { Mic, BarChart2, Target, Heart } from "lucide-react";

export default function ClinicalJourney() {
  const cardVariants = {
    hidden: { opacity: 0, y: 100, z: -200, rotateX: -30, scale: 0.9 },
    show: {
      opacity: 1, y: 0, z: 0, rotateX: 0, scale: 1,
      transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 mb-32 relative" id="clinical-journey">
      <div className="border-t border-[#111111]/10 dark:border-[#F8F9FA]/10 pt-16 mb-12">
        <p className="data-label text-[#82C317] text-xs font-bold mb-3">02 // The Journey</p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Clinical Intelligence.</h2>
        <p className="max-w-2xl text-[#111111]/70 dark:text-[#F8F9FA]/60 text-lg">
          Watch the engine process a live consultation from audio capture to finalized clinical report.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 relative z-20" style={{ perspective: 1200 }}>
        
        {/* Step 1: AI-Powered Speech Analysis */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="bento-item relative overflow-hidden group p-8 md:p-10 rounded-3xl flex flex-col justify-between"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 bg-[#82C317]/20 rounded-full blur-xl group-hover:bg-[#82C317]/40 transition-colors duration-500" />
                <div className="relative w-12 h-12 rounded-2xl bg-white dark:bg-[#111111] border border-[#111111]/10 dark:border-[#F8F9FA]/10 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Mic className="w-5 h-5 text-[#82C317]" />
                </div>
              </div>
              <span className="text-[10px] font-bold tracking-widest text-[#111111]/40 dark:text-[#F8F9FA]/40 uppercase data-label">
                Step 01
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-3">Syllable-Level Analysis</h3>
            <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 text-sm leading-relaxed mb-8">
              ZLAQA AI listens and processes speech in under 30 seconds with ~96% accuracy, detecting repetitions, prolongations, blocks, and interjections to build a color-coded transcript.
            </p>
          </div>
        </motion.div>

        {/* Step 2: Fluency Scoring */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ delay: 0.1 }}
          className="bento-item relative overflow-hidden group p-8 md:p-10 rounded-3xl flex flex-col justify-between"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl group-hover:bg-amber-500/40 transition-colors duration-500" />
                <div className="relative w-12 h-12 rounded-2xl bg-white dark:bg-[#111111] border border-[#111111]/10 dark:border-[#F8F9FA]/10 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <BarChart2 className="w-5 h-5 text-amber-500" />
                </div>
              </div>
              <span className="text-[10px] font-bold tracking-widest text-[#111111]/40 dark:text-[#F8F9FA]/40 uppercase data-label">
                Step 02
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-3">Fluency Scoring System</h3>
            <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 text-sm leading-relaxed mb-8">
              Every session produces a comprehensive Fluency Score from 0 to 100, mapping the analysis into one of four clear severity classifications for immediate clinical insight.
            </p>
          </div>
          <div className="relative z-10 mt-auto p-4 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 rounded-xl border border-[#111111]/10 dark:border-[#F8F9FA]/10 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#111111]/60 dark:text-[#F8F9FA]/60">Overall Fluency</span>
            <div className="flex items-end gap-1.5">
              <div className="text-xl font-black">84<span className="text-xs text-[#111111]/40 dark:text-[#F8F9FA]/40">/100</span></div>
              <div className="text-amber-500 text-[10px] font-bold mb-1 tracking-wider uppercase">[Good]</div>
            </div>
          </div>
        </motion.div>

        {/* Step 3: Targeted Exercises */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ delay: 0.2 }}
          className="bento-item relative overflow-hidden group p-8 md:p-10 rounded-3xl flex flex-col justify-between"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 bg-[#3b82f6]/20 rounded-full blur-xl group-hover:bg-[#3b82f6]/40 transition-colors duration-500" />
                <div className="relative w-12 h-12 rounded-2xl bg-white dark:bg-[#111111] border border-[#111111]/10 dark:border-[#F8F9FA]/10 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Target className="w-5 h-5 text-[#3b82f6]" />
                </div>
              </div>
              <span className="text-[10px] font-bold tracking-widest text-[#111111]/40 dark:text-[#F8F9FA]/40 uppercase data-label">
                Step 03
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-3">Targeted Exercises</h3>
            <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 text-sm leading-relaxed mb-8">
              Generic therapy is obsolete. After each analysis, the engine generates personalized practice sentences that specifically target the patient&apos;s detected problematic syllables and sounds.
            </p>
          </div>
        </motion.div>

        {/* Step 4: Compassionate Insights */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ delay: 0.3 }}
          className="bento-item relative overflow-hidden group p-8 md:p-10 rounded-3xl flex flex-col justify-between"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 bg-[#8b5cf6]/20 rounded-full blur-xl group-hover:bg-[#8b5cf6]/40 transition-colors duration-500" />
                <div className="relative w-12 h-12 rounded-2xl bg-white dark:bg-[#111111] border border-[#111111]/10 dark:border-[#F8F9FA]/10 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Heart className="w-5 h-5 text-[#8b5cf6]" />
                </div>
              </div>
              <span className="text-[10px] font-bold tracking-widest text-[#111111]/40 dark:text-[#F8F9FA]/40 uppercase data-label">
                Step 04
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-3">Insights & Clinical Connection</h3>
            <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 text-sm leading-relaxed mb-8">
              ZLAQA translates speech patterns into compassionate, human-readable insights to keep patients motivated. Through ZLAQA-approved doctors, patients can seamlessly share this data with therapists for remote clinical consultations and guided homework.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
