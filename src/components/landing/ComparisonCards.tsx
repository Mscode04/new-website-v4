"use client";
 
import { motion, useMotionValue, useTransform } from "framer-motion";
import { X, Check, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ComparisonCards() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useTransform(mouseY, [0, 1], [3, -3]);
  const rotateY = useTransform(mouseX, [0, 1], [-3, 3]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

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
      transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.05 }
    }
  };

  return (
    <section id="comparison" className="pt-8 md:pt-14 pb-16 px-6 relative overflow-hidden bg-transparent">

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.17, 0.55, 0.55, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center space-x-2 bg-[#9DDB2C]/10 text-[#5a8216] dark:text-[#9DDB2C] px-4 py-1.5 rounded-full text-sm font-bold mb-6">
            <span>Why We&apos;re Different</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-4 text-zinc-900 dark:text-[#f5f5f5]" style={{ wordSpacing: "0.15em" }}>
            Traditional vs <span className="text-[#9DDB2C]">ZLAQA AI</span>
          </h2>
          <p className="text-xl text-zinc-500 font-light">
            5 Key Differences That Matter
          </p>
        </motion.div>

        {/* Interactive Tilt Container */}
        <motion.div 
          className="relative"
          style={{ perspective: 1200, rotateX, rotateY, transformStyle: "preserve-3d" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Before / After Cards */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-0 relative" style={{ transformStyle: "preserve-3d" }}>
            
            {/* BEFORE CARD */}
            <motion.div 
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-10% 0px" }}
              className="w-full lg:w-auto"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="w-full lg:w-[500px] bg-white dark:bg-[#111111] rounded-[2rem] p-8 md:p-10 shadow-[0_20px_40px_rgba(0,0,0,0.04)] border border-gray-100 dark:border-zinc-800 lg:rotate-[-4deg] lg:translate-x-8 hover:!rotate-0 hover:z-30 transition-all duration-500 ease-out z-10 relative group">
                <div className="absolute -top-5 left-8 bg-zinc-900 dark:bg-zinc-800 text-white px-6 py-2 rounded-full font-black tracking-widest text-sm shadow-lg transform -rotate-2 group-hover:rotate-0 transition-transform">
                  BEFORE
                </div>

                <h3 className="text-2xl font-bold text-zinc-800 dark:text-zinc-200 mb-8 mt-4">
                  Traditional Speech Therapy
                </h3>

                <ul className="space-y-6">
                  {[
                    { title: "Monitoring", desc: "Only during 20–30 min clinic sessions" },
                    { title: "Diagnosis", desc: "Based on short observation, often inaccurate" },
                    { title: "Feedback Speed", desc: "Delayed until next appointment" },
                    { title: "Personalization", desc: "Generic exercises for most patients" },
                    { title: "Progress Tracking", desc: "No continuous measurement" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <div className="mt-1 mr-4 w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0">
                        <X className="w-4 h-4 text-red-600 dark:text-red-400" />
                      </div>
                      <div>
                        <p className="font-bold text-zinc-900 dark:text-white mb-1">{item.title}</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Blob decoration between cards */}
            {/* <div 
              className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-32 h-32 bg-gradient-to-br from-[#9DDB2C] to-[#4a8c00] rounded-full blur-md opacity-30 mix-blend-multiply dark:mix-blend-screen pointer-events-none transform rotate-12 scale-150"
              style={{ borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%" }}
            /> */}

            {/* AFTER CARD */}
            <motion.div 
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-10% 0px" }}
              className="w-full lg:w-auto"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="w-full lg:w-[500px] bg-white dark:bg-[#111111] rounded-[2rem] p-8 md:p-10 shadow-[0_20px_40px_rgba(0,0,0,0.04)] border border-gray-100 dark:border-[#9DDB2C]/30 lg:rotate-[4deg] lg:-translate-x-8 hover:!rotate-0 transition-all duration-500 ease-out z-20 relative group hover:z-30">
                <div className="absolute -bottom-5 right-8 bg-[#9DDB2C] text-black px-6 py-2 rounded-full font-black tracking-widest text-sm shadow-[0_0_20px_rgba(157,219,44,0.4)] transform rotate-2 group-hover:rotate-0 transition-transform">
                  AFTER
                </div>

                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8 mt-4 flex items-center">
                  ZLAQA AI
                  <span className="bg-[#9DDB2C] text-black text-[10px] px-2 py-0.5 rounded-full font-black tracking-widest ml-3">NEW</span>
                </h3>

                <ul className="space-y-6">
                  {[
                    { title: "Monitoring", desc: "24/7 real-life monitoring through wearable + AI" },
                    { title: "Diagnosis", desc: "Data-driven continuous analysis, highly accurate" },
                    { title: "Feedback Speed", desc: "Instant real-time feedback in real-life situations" },
                    { title: "Personalization", desc: "Fully adaptive to each person's unique speech pattern" },
                    { title: "Progress Tracking", desc: "Measurable score with daily insights" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <div className="mt-1 mr-4 w-6 h-6 rounded-full bg-[#9DDB2C]/20 flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 text-[#71a31b] dark:text-[#9DDB2C]" />
                      </div>
                      <div>
                        <p className="font-bold text-zinc-900 dark:text-white mb-1">{item.title}</p>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </motion.div>

        {/* Explore all features CTA */}
        <div className="flex justify-center mt-12 relative z-30">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full bg-zinc-900 hover:bg-black dark:bg-[#9DDB2C] dark:hover:bg-[#aef036] text-white dark:text-black border border-transparent shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            Experience ZLAQA in action <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
