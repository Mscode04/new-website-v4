"use client";

import { motion } from "framer-motion";
import { Mic, FileCheck2, Stethoscope } from "lucide-react";
import { useState, useEffect } from "react";

const steps = [
  {
    icon: Mic,
    title: "1. Record Audio",
    desc: "The patient completes a targeted reading exercise while our AI securely records the session in real-time."
  },
  {
    icon: FileCheck2,
    title: "2. Instant Report",
    desc: "Within seconds, Zlaqa processes the audio, generating a syllable-level fluency score and a detailed clinical report."
  },
  {
    icon: Stethoscope,
    title: "3. Doctor Consultation",
    desc: "The therapist reviews the AI-generated insights to provide personalized feedback and assign the next set of exercises."
  }
];

export default function ScienceTimeline() {
  const [activeStep, setActiveStep] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev >= 3 ? 1 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="max-w-7xl mx-auto px-6 mb-40 relative z-20">
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">The Science Behind ZLAQA</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12" style={{ perspective: 1200 }}>
        
        {/* Left Column: The Hybrid Approach */}
        <motion.div 
          initial={{ opacity: 0, y: 100, z: -200, rotateX: -30, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, z: 0, rotateX: 0, scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="bento-item bg-transparent border border-[#111111]/10 dark:border-[#F8F9FA]/10 p-8 md:p-10 rounded-3xl relative overflow-hidden backdrop-blur-sm flex flex-col justify-center"
        >
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <h3 className="text-3xl font-bold">The Hybrid Approach</h3>
          </div>
          <p className="text-sm text-[#111111]/70 dark:text-[#F8F9FA]/60 leading-relaxed mb-6 relative z-10">
            Pure algorithmic assessment often fails to capture the nuanced psychological and physical concomitants of stuttering. ZLAQA&apos;s hybrid approach merges raw, high-frequency audio analysis with human-in-the-loop clinical oversight.
          </p>
          <div className="flex items-center gap-4 text-xs font-mono font-bold text-[#111111] dark:text-[#F8F9FA] relative z-10 flex-wrap">
            <span className="px-3 py-1 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 rounded">Audio DSP</span>
            <span>+</span>
            <span className="px-3 py-1 bg-[#82C317]/20 text-[#82C317] rounded">Zlaqa AI</span>
            <span>+</span>
            <span className="px-3 py-1 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 rounded">Clinical Matrix</span>
          </div>
        </motion.div>

        {/* Right Column: Workflow Timeline */}
        <motion.div 
          initial={{ opacity: 0, y: 100, z: -200, rotateX: -30, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, z: 0, rotateX: 0, scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="bento-item bg-[#111111] text-[#F8F9FA] dark:bg-[#111111] dark:text-[#F8F9FA] border border-[#111111]/10 dark:border-[#F8F9FA]/10 p-8 md:p-10 rounded-3xl relative overflow-hidden backdrop-blur-sm flex flex-col justify-center min-h-[350px]"
        >
          <div className="mb-8 w-full">
            <p className="text-[10px] font-bold tracking-widest text-[#F8F9FA]/40 uppercase mb-2">Workflow</p>
            <h4 className="text-2xl font-bold mb-2 text-white">How it works</h4>
          </div>

          {/* Timeline Steps Indicator */}
          <div className="flex items-center justify-between mb-8 relative w-full px-2">
            <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-white/10 -translate-y-1/2 z-0 rounded" />
            <div 
              className="absolute top-1/2 left-4 h-0.5 bg-[#82C317] -translate-y-1/2 z-0 transition-all duration-500 rounded"
              style={{ width: `${(activeStep - 1) * 50}%` }}
            />
            
            {steps.map((step, idx) => {
              const stepNum = idx + 1;
              const isActive = stepNum === activeStep;
              const isPast = stepNum <= activeStep;
              const Icon = step.icon;
              
              return (
                <button 
                  key={idx}
                  onClick={() => setActiveStep(stepNum)}
                  className={`relative z-10 w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                    isActive 
                      ? "border-[#82C317] bg-[#111111] scale-110 bg-[#82C317]/10 text-[#82C317]" 
                      : isPast
                        ? "border-[#82C317] bg-[#111111] text-[#82C317]"
                        : "border-white/20 bg-[#111111] text-white/40"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </button>
              );
            })}
          </div>

          {/* Swipeable Content Area */}
          <div className="relative w-full overflow-hidden flex-1 flex items-center">
            <div 
              className="absolute flex w-[300%] transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${(activeStep - 1) * (100 / 3)}%)` }}
            >
              {steps.map((step, idx) => {
                const isActive = (idx + 1) === activeStep;
                return (
                  <div key={idx} className="w-1/3 px-2 flex flex-col justify-start">
                    <h5 className={`text-lg font-bold mb-2 transition-colors duration-300 ${isActive ? "text-[#82C317]" : "text-white"}`}>
                      {step.title}
                    </h5>
                    <p className="text-sm text-[#F8F9FA]/70 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
