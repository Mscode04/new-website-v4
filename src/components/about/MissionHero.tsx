"use client";

import { motion } from "framer-motion";

export default function MissionHero() {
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
    <section className="max-w-7xl mx-auto px-6 mb-32 pt-32 md:pt-40 text-center z-10 relative">
      <motion.div variants={containerVariants} initial="hidden" animate="show">
        <motion.p 
          variants={itemVariants}
          className="text-[#82C317] font-bold tracking-widest uppercase text-sm mb-6"
        >
          Our Mission
        </motion.p>
        
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter leading-[1.05] mb-8 max-w-5xl mx-auto"
        >
          Pioneering the future of<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#111111] to-[#6b6b6b] dark:from-[#F8F9FA] dark:to-[#888888]">
            clinical speech therapy.
          </span>
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-[#111111]/70 dark:text-[#F8F9FA]/60 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
        >
          We built ZLAQA AI to bridge the gap between world-class clinical expertise and accessible, hybrid AI technology. Our goal is to empower patients and therapists alike.
        </motion.p>
      </motion.div>
    </section>
  );
}
