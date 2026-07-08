"use client";

import { motion } from "framer-motion";
import { User, Shield, Stethoscope } from "lucide-react";

export default function AudienceSegment() {
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 100, 
      z: -200, 
      rotateX: -30, 
      scale: 0.9 
    },
    show: {
      opacity: 1,
      y: 0,
      z: 0,
      rotateX: 0,
      scale: 1,
      transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 mb-32 relative z-20">
      <div style={{ perspective: 1200 }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Patient */}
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
                    <User className="w-5 h-5 text-[#82C317]" />
                  </div>
                </div>
                <span className="text-[10px] font-bold tracking-widest text-[#111111]/40 dark:text-[#F8F9FA]/40 uppercase data-label">
                  For Users
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Patients</h3>
              <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 text-sm leading-relaxed mb-8">
                Overcome fluency challenges with real-time AI analysis and targeted, personalized exercises based on your unique phonetic profile.
              </p>
            </div>
            
            {/* Micro-UI Data block */}
            <div className="relative z-10 w-full mt-auto p-4 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 rounded-xl border border-[#111111]/10 dark:border-[#F8F9FA]/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111111]/60 dark:text-[#F8F9FA]/60">Phonetic Profile</span>
              <div className="flex items-end gap-0.5 h-4 text-[#82C317]">
                <div className="w-1 bg-current rounded-sm waveform-bar-bounce" style={{ animationDelay: "0.1s" }} />
                <div className="w-1 bg-current rounded-sm waveform-bar-bounce" style={{ animationDelay: "0.3s" }} />
                <div className="w-1 bg-current rounded-sm waveform-bar-bounce" style={{ animationDelay: "0.5s" }} />
                <div className="w-1 bg-current rounded-sm waveform-bar-bounce" style={{ animationDelay: "0.2s" }} />
              </div>
            </div>
          </motion.div>

          {/* Guardian */}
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
                  <div className="absolute inset-0 bg-[#3b82f6]/20 rounded-full blur-xl group-hover:bg-[#3b82f6]/40 transition-colors duration-500" />
                  <div className="relative w-12 h-12 rounded-2xl bg-white dark:bg-[#111111] border border-[#111111]/10 dark:border-[#F8F9FA]/10 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <Shield className="w-5 h-5 text-[#3b82f6]" />
                  </div>
                </div>
                <span className="text-[10px] font-bold tracking-widest text-[#111111]/40 dark:text-[#F8F9FA]/40 uppercase data-label">
                  For Caretakers
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Guardians</h3>
              <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 text-sm leading-relaxed mb-8">
                Manage therapy for minors safely. Monitor progress, access clinical reports, and coordinate seamlessly with assigned therapists.
              </p>
            </div>
            
            {/* Micro-UI Data block */}
            <div className="relative z-10 w-full mt-auto p-4 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 rounded-xl border border-[#111111]/10 dark:border-[#F8F9FA]/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111111]/60 dark:text-[#F8F9FA]/60">Activity Log</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#3b82f6] animate-pulse" />
                <span className="text-[10px] font-bold text-[#3b82f6] uppercase tracking-wider">Sync Active</span>
              </div>
            </div>
          </motion.div>

          {/* Therapist */}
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
                  <div className="absolute inset-0 bg-[#8b5cf6]/20 rounded-full blur-xl group-hover:bg-[#8b5cf6]/40 transition-colors duration-500" />
                  <div className="relative w-12 h-12 rounded-2xl bg-white dark:bg-[#111111] border border-[#111111]/10 dark:border-[#F8F9FA]/10 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <Stethoscope className="w-5 h-5 text-[#8b5cf6]" />
                  </div>
                </div>
                <span className="text-[10px] font-bold tracking-widest text-[#111111]/40 dark:text-[#F8F9FA]/40 uppercase data-label">
                  For Clinicians
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Therapists</h3>
              <p className="text-[#111111]/70 dark:text-[#F8F9FA]/60 text-sm leading-relaxed mb-8">
                Elevate your practice with AI-assisted consultations, automated CFA scoring, and comprehensive patient roster management.
              </p>
            </div>
            
            {/* Micro-UI Data block */}
            <div className="relative z-10 w-full mt-auto p-4 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 rounded-xl border border-[#111111]/10 dark:border-[#F8F9FA]/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111111]/60 dark:text-[#F8F9FA]/60">Active Roster</span>
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full border border-white dark:border-[#111111] bg-[#111111]/10 dark:bg-[#F8F9FA]/10" />
                <div className="w-6 h-6 rounded-full border border-white dark:border-[#111111] bg-[#111111]/20 dark:bg-[#F8F9FA]/20" />
                <div className="w-6 h-6 rounded-full border border-white dark:border-[#111111] bg-[#8b5cf6] flex items-center justify-center text-[8px] font-bold text-white">
                  +42
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
