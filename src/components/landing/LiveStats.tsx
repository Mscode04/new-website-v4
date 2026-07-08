"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ from, to, duration, format }: { from: number; to: number; duration: number; format?: (v: number) => string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });
  const motionValue = useMotionValue(from);

  useEffect(() => {
    if (inView) {
      const controls = animate(motionValue, to, { duration });
      return controls.stop;
    }
  }, [inView, motionValue, to, duration]);

  useEffect(() => {
    return motionValue.on("change", (latest) => {
      if (nodeRef.current) {
        nodeRef.current.textContent = format ? format(latest) : Math.round(latest).toString();
      }
    });
  }, [motionValue, format]);

  return <span ref={nodeRef} />;
}

export default function LiveStats() {
  const containerRef = useRef<HTMLDivElement>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.17, 0.55, 0.55, 1] }
    },
  };

  return (
    <section className="pt-8 pb-16 md:py-16 bg-transparent relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: "url(\"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA0MCAwIEwgMCAwIDAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxNTcsIDIxOSwgNDQsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==\")"
        }}
      />
      {/* <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          ref={containerRef}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16 text-center"
        >
          <motion.div variants={itemVariants}>
            <div className="text-5xl md:text-6xl font-black font-numeric tracking-tighter text-black dark:text-[#f5f5f5] mb-2">
              <Counter from={0} to={97.3} duration={2} format={(v) => v.toFixed(1)} />%
            </div>
            <div className="text-sm uppercase tracking-wider font-bold text-zinc-500">Avg Accuracy</div>
          </motion.div>
          <motion.div variants={itemVariants}>
            <div className="text-5xl md:text-6xl font-black font-numeric tracking-tighter text-black dark:text-[#f5f5f5] mb-2">
              <Counter from={0} to={50} duration={2} format={(v) => Math.round(v).toLocaleString()} />+
            </div>
            <div className="text-sm uppercase tracking-wider font-bold text-zinc-500">Sessions Analyzed</div>
          </motion.div>
          <motion.div variants={itemVariants}>
            <div className="text-5xl md:text-6xl font-black font-numeric tracking-tighter text-black dark:text-[#f5f5f5] mb-2">
              <Counter from={0} to={10} duration={2} format={(v) => Math.round(v).toLocaleString()} />+
            </div>
            <div className="text-sm uppercase tracking-wider font-bold text-zinc-500">Active Users</div>
          </motion.div>
          <motion.div variants={itemVariants}>
            <div className="text-5xl md:text-6xl font-black font-numeric tracking-tighter text-black dark:text-[#f5f5f5] mb-2">
              <Counter from={0} to={30} duration={2} />+
            </div>
            <div className="text-sm uppercase tracking-wider font-bold text-zinc-500">Active Doctors</div>
          </motion.div>
        </motion.div>
      </div> */}
    </section>
  );
}
