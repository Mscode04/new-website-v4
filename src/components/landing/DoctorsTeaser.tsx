"use client";

import { motion } from "framer-motion";
import { Stethoscope, ArrowRight, Activity, MessageSquare, Heart } from "lucide-react";
import Link from "next/link";
import { handleAuthAction } from "@/config/site";

function Reveal({ children, delay = 0, direction = "up" }: { children: React.ReactNode; delay?: number; direction?: "up" | "left" | "right" }) {
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 28 : 0,
      x: direction === "left" ? -28 : direction === "right" ? 28 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}

export default function DoctorsTeaser() {
  return (
    <section className="relative z-10 py-20 bg-transparent overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Clinical Information & CTA */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-6">
              <Reveal delay={0.1}>
                <span className="inline-flex items-center gap-2 bg-[#9DDB2C]/10 text-[#5a8216] dark:text-[#9DDB2C] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Stethoscope className="w-3.5 h-3.5" /> For Clinicians & Doctors
                </span>
              </Reveal>

              <Reveal delay={0.18}>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-black dark:text-[#f5f5f5] leading-tight">
                  Clinic-grade intelligence between sessions
                </h2>
              </Reveal>

              <Reveal delay={0.25}>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Provide continuous care with automated, objective voice analytics. ZLAQA tracks patient speech patterns in real-life scenarios, delivering rich trends and summaries that save manual reporting hours.
                </p>
              </Reveal>
            </div>

            {/* Continuous Metrics Feature Row */}
            <Reveal delay={0.3}>
              <div className="flex items-start gap-3.5 bg-zinc-50 dark:bg-white/5 p-5 rounded-2xl border border-zinc-200/50 dark:border-white/5 max-w-lg">
                <div className="mt-0.5 w-7 h-7 rounded-lg bg-[#9DDB2C]/15 flex items-center justify-center shrink-0">
                  <Activity className="w-4 h-4 text-[#5a8216] dark:text-[#9DDB2C]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white">Continuous Trend Monitoring</h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    Track patient fluency, pronunciation accuracy, and speech rates in natural conversation outside clinical sessions.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <Link
                  href="/doctors"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full bg-zinc-900 hover:bg-black dark:bg-[#9DDB2C] dark:hover:bg-[#aef036] text-white dark:text-black shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 text-center"
                >
                  Empower your clinic <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#"
                  onClick={(e) => handleAuthAction(e, "doctorRegister")}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/5 text-zinc-700 dark:text-zinc-300 transition-all duration-300 text-center"
                >
                  Partner with ZLAQA
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column - Clinician Dashboard Mockup Card */}
          <div className="lg:col-span-6">
            <Reveal delay={0.35} direction="right">
              <div className="bg-white/40 dark:bg-zinc-900/30 backdrop-blur-xl border border-zinc-200/50 dark:border-white/5 rounded-[2rem] p-6 sm:p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.06)] dark:shadow-none relative overflow-hidden group hover:border-[#9DDB2C]/30 transition-all duration-700">
                {/* Visual Glow */}
                <div className="absolute -left-20 -bottom-20 w-40 h-40 bg-[#9DDB2C]/5 rounded-full blur-3xl pointer-events-none" />

                {/* Dashboard Header */}
                <div className="flex items-center justify-between pb-6 border-b border-zinc-200/60 dark:border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[#9DDB2C] animate-pulse" />
                    <div>
                      <h3 className="font-bold text-sm text-zinc-900 dark:text-white">Active Session Tracker</h3>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-semibold tracking-wide uppercase mt-0.5">Patient: Marcus Chen</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold tracking-wider text-[#5a8216] dark:text-[#9DDB2C] uppercase bg-[#9DDB2C]/10 px-2 py-1 rounded-md">
                    Live Analyzer
                  </span>
                </div>

                {/* Dashboard Body Content */}
                <div className="py-6 space-y-6">
                  {/* Waveform Mock */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[11px] font-bold text-zinc-500 uppercase">
                      <span>Audio Input Stream</span>
                      <span className="text-zinc-400 dark:text-zinc-600 font-mono">16.4 kHz / PCM</span>
                    </div>
                    <div className="h-16 flex items-center justify-between gap-1.5 px-3 bg-zinc-50/50 dark:bg-white/5 rounded-2xl border border-zinc-200/30 dark:border-transparent">
                      {[15, 30, 20, 40, 60, 45, 25, 35, 50, 75, 90, 80, 60, 40, 55, 35, 20, 45, 60, 30, 15].map((height, i) => (
                        <div 
                          key={i}
                          style={{ height: `${height}%` }}
                          className={`w-1 rounded-full ${i % 2 === 0 ? "bg-[#5a8216] dark:bg-[#9DDB2C]" : "bg-[#5a8216]/50 dark:bg-[#9DDB2C]/50"}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Real-time Analysis Metric Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-50/50 dark:bg-white/5 border border-zinc-200/30 dark:border-transparent p-4 rounded-2xl">
                      <span className="text-[10px] font-bold text-zinc-400 dark:text-neutral-500 uppercase tracking-wide">Fluency Index</span>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-black text-zinc-950 dark:text-white">84.6%</span>
                        <span className="text-xs font-semibold text-emerald-500">+2.4%</span>
                      </div>
                    </div>

                    <div className="bg-zinc-50/50 dark:bg-white/5 border border-zinc-200/30 dark:border-transparent p-4 rounded-2xl">
                      <span className="text-[10px] font-bold text-zinc-400 dark:text-neutral-500 uppercase tracking-wide">Speech Rate</span>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-black text-zinc-950 dark:text-white">124 WPM</span>
                        <span className="text-xs font-semibold text-zinc-400 dark:text-neutral-500">Optimal</span>
                      </div>
                    </div>
                  </div>

                  {/* Real-time AI generated clinician summary */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-500 uppercase">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>AI Diagnostic Digest</span>
                    </div>
                    <div className="p-4 bg-zinc-50/50 dark:bg-white/5 border border-zinc-200/30 dark:border-transparent rounded-2xl text-[12px] leading-relaxed text-zinc-700 dark:text-zinc-300 font-medium">
                      Patient shows significant improvement in fricative articulation. Slight hesitations detected during initial plosive syllables (/b/, /p/). Automatic daily report generated.
                    </div>
                  </div>
                </div>

                {/* Dashboard Footer Action preview */}
                <div className="pt-4 border-t border-zinc-200/60 dark:border-white/5 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-[#5a8216] dark:text-[#9DDB2C]" /> Compliance standard active
                  </span>
                  <span className="text-[#5a8216] dark:text-[#9DDB2C] font-semibold">Ready to Sync</span>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
