"use client";

import { motion } from "framer-motion";
import { Caveat } from "next/font/google";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const caveat = Caveat({ subsets: ["latin"], weight: "600" });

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

export default function FoundersNote() {
  return (
    <section className="relative z-10 py-20 bg-transparent">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column - The Origin Story */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <Reveal delay={0.15}>
                <span className="text-xs font-black tracking-[0.2em] uppercase text-[#5a8216] dark:text-[#9DDB2C]">
                  Our Origins
                </span>
              </Reveal>
              
              <Reveal delay={0.22}>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-black dark:text-[#f5f5f5]">
                  Why we created ZLAQA
                </h2>
              </Reveal>

              <Reveal delay={0.3}>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                  Speech care shouldn&apos;t stop when you leave the clinic. We built ZLAQA to bridge the gap between sessions, replacing fragmented tools with ambient, real-time speech intelligence that empowers both patients and clinicians.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.38} direction="left">
              <div className="relative pl-6 border-l-2 border-[#9DDB2C] py-2">
                <p className="font-serif italic text-lg md:text-xl text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  &ldquo;I stammered my whole life. The community and real-time support I needed simply did not exist. So I built it.&rdquo;
                </p>
                <div className="flex items-center gap-4 mt-6">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800 shrink-0">
                    <Image 
                      src="/shaheen..JPEG" 
                      alt="Shaheen K P" 
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className={`${caveat.className} text-3xl text-black dark:text-[#f5f5f5] leading-none`}>
                      Shaheen KP
                    </p>
                    <p className="text-[10px] font-black tracking-widest text-[#5a8216] dark:text-[#9DDB2C] uppercase mt-1">
                      Founder - ZLAQA AI LABS
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.42}>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full bg-zinc-900 hover:bg-black dark:bg-[#9DDB2C] dark:hover:bg-[#aef036] text-white dark:text-black shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  More about ZLAQA <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column - Unified Vision, Mission & Stats Card */}
          <div className="lg:col-span-5">
            <Reveal delay={0.45} direction="right">
              <div className="h-full bg-white/40 dark:bg-zinc-900/30 backdrop-blur-xl border border-zinc-200/50 dark:border-white/5 rounded-3xl p-8 flex flex-col justify-between shadow-[0_8px_30px_rgb(0,0,0,0.02)] dark:shadow-none relative overflow-hidden group hover:border-[#9DDB2C]/30 transition-all duration-700">
                {/* Subtle Visual Glow */}
                <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#9DDB2C]/10 rounded-full blur-3xl group-hover:bg-[#9DDB2C]/20 transition-all duration-700 pointer-events-none" />
                
                <div className="space-y-8">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-[#5a8216] dark:text-[#9DDB2C] uppercase block mb-2">
                      Core Goal
                    </span>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Vision</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      Zero barriers between a person&apos;s voice and their ability to communicate effectively.
                    </p>
                  </div>

                  <div className="border-t border-zinc-200/60 dark:border-white/5 pt-6">
                    <span className="text-[10px] font-bold tracking-widest text-[#5a8216] dark:text-[#9DDB2C] uppercase block mb-2">
                      Empowerment
                    </span>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Mission</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      Real-time, adaptive speech analysis empowering patients and clinicians every day.
                    </p>
                  </div>
                </div>

                {/* <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-zinc-200/60 dark:border-white/5">
                  <div className="bg-zinc-50/50 dark:bg-white/5 p-4 rounded-2xl border border-zinc-200/30 dark:border-transparent">
                    <span className="text-2xl font-black text-[#5a8216] dark:text-[#9DDB2C] block">3×</span>
                    <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mt-1 block">
                      Faster clinical feedback
                    </span>
                  </div>
                  <div className="bg-zinc-50/50 dark:bg-white/5 p-4 rounded-2xl border border-zinc-200/30 dark:border-transparent">
                    <span className="text-2xl font-black text-[#5a8216] dark:text-[#9DDB2C] block">40%</span>
                    <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mt-1 block">
                      Reduced tool overhead
                    </span>
                  </div>
                </div> */}
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
