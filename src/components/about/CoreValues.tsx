"use client";

import { motion } from "framer-motion";
import { Microscope, Zap, ShieldCheck } from "lucide-react";

export default function CoreValues() {
  const cardVariants = {
    hidden: { opacity: 0, y: 100, z: -200, rotateX: -30, scale: 0.9 },
    show: {
      opacity: 1, y: 0, z: 0, rotateX: 0, scale: 1,
      transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const values = [
    {
      icon: <Microscope className="w-6 h-6 text-[#111111] dark:text-[#F8F9FA]" />,
      iconBg: "bg-[#111111]/5 dark:bg-[#F8F9FA]/5",
      title: "Clinically Rooted",
      desc: "Built alongside licensed SLPs. We don't replace the therapist; we provide them with superhuman analytical tools and automated workflows."
    },
    {
      icon: <Zap className="w-6 h-6 text-[#82C317]" />,
      iconBg: "bg-[#82C317]/10",
      title: "AI with a Purpose",
      desc: "Leveraging the cutting-edge Gemini API, we process syllable-level phonetic data at speeds impossible for human clinicians, ensuring zero latency in care."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#111111] dark:text-[#F8F9FA]" />,
      iconBg: "bg-[#111111]/5 dark:bg-[#F8F9FA]/5",
      title: "Uncompromising Privacy",
      desc: "Speech data is deeply personal. We employ medical-grade encryption and strict anonymization pipelines to ensure your voice remains exclusively yours."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 mb-32 relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{ perspective: 1200 }}>
        {values.map((val, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ delay: idx * 0.1 }}
            className="bento-item flex-1 bg-[#F8F9FA]/90 dark:bg-[#0a0a0a]/90 border border-[#111111]/10 dark:border-[#F8F9FA]/10 p-10 rounded-3xl backdrop-blur-xl hover:bg-white dark:hover:bg-[#111111] overflow-hidden relative"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${val.iconBg}`}>
              {val.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{val.title}</h3>
            <p className="text-[#111111]/60 dark:text-[#F8F9FA]/50 text-sm leading-relaxed">
              {val.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
