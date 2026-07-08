"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

// --- Data ---
const phases = [
  {
    title: "Real-time Tracking",
    whatYouGet: ["Continuous speech capture", "Background noise isolation", "Instant biometric parsing"],
    actionItems: ["Configure daily schedule", "Set tracking sensitivity", "Connect ambient microphones"]
  },
  {
    title: "Continuous Practice",
    whatYouGet: ["Gamified daily exercises", "Adaptive difficulty curves", "Therapist-assigned modules"],
    actionItems: ["Start quick vocal warmup", "Review weekly module", "Unlock new exercise tier"]
  },
  {
    title: "Objective Insights",
    whatYouGet: ["Phonetic accuracy scoring", "Fluency rate tracking", "Long-term progression curves"],
    actionItems: ["Export monthly report", "Analyze specific phonemes", "Share data with clinician"]
  },
  {
    title: "Accessible Support",
    whatYouGet: ["24/7 AI-driven assistance", "Multilingual guidance", "Low-bandwidth mode"],
    actionItems: ["Ask AI a question", "Change interface language", "Download offline packs"]
  },
  {
    title: "Personalized Config",
    whatYouGet: ["Machine learning baselines", "Voice profile generation", "Custom accent mapping"],
    actionItems: ["Record voice baseline", "Fine-tune error detection", "Update demographic info"]
  }
];

// --- Sub-component for individual card physics ---
function CarouselCard({
  phase,
  index,
  scrollIndex,
}: {
  phase: typeof phases[0];
  index: number;
  scrollIndex: MotionValue<number>;
}) {
  // Continuous mathematical distance from the center (0 means this card is perfectly centered)
  const offset = useTransform(scrollIndex, (v) => index - v);

  // 3D Transforms mapped directly to the continuous offset
  const x = useTransform(offset, (v) => v * 320); // Horizontal fan out
  const z = useTransform(offset, (v) => -Math.abs(v) * 150); // Push peripherals back
  const rotateY = useTransform(offset, (v) => v * -15); // Rotate towards center

  // Visual interpolations
  const scale = useTransform(offset, [-3, 0, 3], [0.75, 1, 0.75]);
  const opacity = useTransform(offset, [-2, -1, 0, 1, 2], [0, 0.4, 1, 0.4, 0]);
  const filter = useTransform(
    offset,
    [-2, -1, 0, 1, 2],
    ["blur(8px)", "blur(4px)", "blur(0px)", "blur(4px)", "blur(8px)"]
  );
  
  const zIndex = useTransform(offset, (v) => 10 - Math.round(Math.abs(v)));
  const pointerEvents = useTransform(offset, (v) => (Math.abs(v) < 0.5 ? "auto" : "none"));

  return (
    <motion.div
      style={{
        x,
        z,
        rotateY,
        scale,
        opacity,
        filter,
        zIndex,
        pointerEvents,
        transformStyle: "preserve-3d",
      }}
      className="absolute w-[320px] sm:w-[380px] h-[420px] flex flex-col p-8 rounded-3xl backdrop-blur-md border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#141414] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)]"
    >
      <div className="space-y-8 select-none">
        {/* Card Header */}
        <div className="space-y-2">
          <span className="font-mono text-xs tracking-widest uppercase text-[#22C55E]">
            Phase {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {phase.title}
          </h3>
        </div>

        <div className="space-y-6">
          {/* Section 1: What You Get */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-neutral-500">
              What You Get
            </h4>
            <ul className="space-y-3">
              {phase.whatYouGet.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#22C55E]" />
                  <span className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 2: Action Items */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-neutral-500">
              Action Items
            </h4>
            <ul className="space-y-3">
              {phase.actionItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-zinc-300 dark:bg-zinc-600" />
                  <span className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ZlaqaProgressiveSlider() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Track the absolute scroll progress through this specific 400vh section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Mathematically map the 0-1 progress directly to a 0-4 float index
  const scrollIndex = useTransform(scrollYProgress, [0, 1], [0, phases.length - 1]);

  return (
    <section ref={sectionRef} className="relative z-10 bg-transparent h-[400vh]">
      {/* Sticky Viewport - Pins to screen while user scrolls through the 400vh */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        
        {/* Header */}
        <div className="w-full max-w-[1400px] mx-auto px-6 mb-16">
          <div className="text-center space-y-4 relative z-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">Why Choose ZLAQA</h2>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto text-lg font-light tracking-wide">
              Discover the core benefits that set our platform apart through a progressive, clinically-validated pathway.
            </p>
          </div>
        </div>

        {/* 3D Cover Flow Display */}
        <div 
          className="relative w-full max-w-[1200px] h-[500px] mx-auto flex items-center justify-center"
          style={{ perspective: "1200px" }}
        >
          <div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
            {phases.map((phase, index) => (
              <CarouselCard
                key={index}
                phase={phase}
                index={index}
                scrollIndex={scrollIndex}
              />
            ))}
          </div>
        </div>

        {/* Continuous Scroll Progress Indicator Bar */}
        {/* <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 z-50">
          {phases.map((_, i) => {
            // Visual math for the bottom progress dots
            const dotOpacity = useTransform(scrollIndex, [i - 1.5, i, i + 1.5], [0.3, 1, 0.3]);
            const dotWidth = useTransform(scrollIndex, [i - 0.5, i, i + 0.5], [8, 32, 8]);
            const dotBg = useTransform(
              scrollIndex, 
              [i - 0.5, i, i + 0.5], 
              ["#d4d4d8", "#22C55E", "#d4d4d8"] // zinc-300 to green
            );

            return (
              <motion.div
                key={i}
                style={{
                  opacity: dotOpacity,
                  width: dotWidth,
                  backgroundColor: dotBg,
                }}
                className="h-2 rounded-full"
              />
            );
          })}
        </div> */}

      </div>
    </section>
  );
}
