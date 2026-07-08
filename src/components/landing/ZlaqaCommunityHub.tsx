"use client";

import React, { useState, useEffect } from "react";
import { motion, useAnimation, useReducedMotion } from "framer-motion";
import { Star, Calendar, Users, ArrowRight, ChevronRight } from "lucide-react";

// --- Physics ---
const cinematicTransition = { duration: 0.8, ease: [0.16, 1, 0.3, 1] };

// --- Data ---
const partners = ["RAC Global", "Kerala Startup Mission", "Mindi Thudangam", "VoxDynamics", "CognitiveCare", "SpeakForward",  "Zlaqa.ai"];

const testimonials = [
  { name: "Community Member", role: "The Malabar Gathering", quote: "For the first time in my life — I was in a room where nobody rushed me." },
  { name: "Marcus Chen", role: "Patient", quote: "The real-time feedback gave me the confidence to speak up in meetings again. It feels like having a coach in my pocket." },
  { name: "Dr. Elena Rostova", role: "Head of Audiology", quote: "Finally, a tool that respects both clinical rigor and patient dignity. The objective insights are game-changing for our department." },
  { name: "David Kim", role: "Voice Coach", quote: "I recommend this to all my corporate clients. The nuanced analytics help us pinpoint exactly where the breakdown happens." },
  { name: "Aisha Patel", role: "Parent", quote: "Seeing my son's progress mapped out objectively gave us so much hope. We can finally see the small wins." },
  { name: "James Wilson", role: "School Administrator", quote: "Integrating ZLAQA into our special education programs has allowed us to support more students effectively, providing clear metrics for their IEP goals." },
];

const events = [
  { 
    date: "MAY 16", 
    title: "The Malabar Gathering", 
    desc: "Mindi Thudangam officially launched the Malabar Chapter at the Institute of Palliative Medicine, Kozhikode. 85+ people showed up — people who stammer, their families, speech therapists, doctors, and community leaders.", 
    speakers: "Dr. Sarah Jenkins, Dr. Elena Rostova",
    link: "https://community.zlaqa.com/malabar-gathering"
  },
  { 
    date: "NOV 05", 
    title: "Malabar started speaking. Thiruvananthapuram is next.", 
    desc: "We are actively planning our next chapter gathering in Thiruvananthapuram. Our mission is to expand this warm, supportive space to speakers across Travancore.", 
    speakers: "Shaheen K P, Marcus Chen",
    link: "https://community.zlaqa.com"
  },
];

const avatars = ["JD", "MC", "ER", "DK", "AP", "SJ"];

// --- Sub-components ---

// 1. Infinite Marquee
function InfiniteMarquee() {
  const controls = useAnimation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!shouldReduceMotion) {
      controls.start({
        x: ["0%", "-50%"],
        transition: { duration: 40, ease: "linear", repeat: Infinity },
      });
    }
  }, [controls, shouldReduceMotion]);

  const items = [...partners, ...partners, ...partners];

  return (
    <div className="relative w-full overflow-hidden py-12"
         style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}
    >
      <motion.div className="flex w-max gap-16 md:gap-32 items-center" animate={controls}>
        {items.map((partner, i) => (
          <motion.div 
            key={i} 
            className="text-2xl md:text-4xl font-black uppercase tracking-widest text-black/20 dark:text-white/20 hover:text-[#5a8216] dark:hover:text-[#9DDB2C] hover:scale-105 transition-all duration-300 cursor-default whitespace-nowrap"
          >
            {partner}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// 3. Event Row
function EventRow({ event, index }: { event: any, index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ...cinematicTransition, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`border-b border-zinc-200 dark:border-white/10 p-6 md:p-8 cursor-pointer overflow-hidden transition-colors duration-700 ${isHovered ? 'border-[#9DDB2C]/30 bg-[#9DDB2C]/5' : ''}`}
    >
      <motion.div layout className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start md:items-center gap-4 md:gap-8 flex-col md:flex-row">
          <div className="flex items-center gap-3 w-32 shrink-0">
            <Calendar className={`w-5 h-5 ${isHovered ? 'text-[#5a8216] dark:text-[#9DDB2C]' : 'text-zinc-500'} transition-colors duration-300`} />
            <span className={`font-numeric font-bold tracking-wider ${isHovered ? 'text-[#5a8216] dark:text-[#9DDB2C]' : 'text-zinc-500'} transition-colors duration-300`}>{event.date}</span>
          </div>
          <h4 className="text-xl font-bold text-zinc-900 dark:text-white">{event.title}</h4>
        </div>
        <a
          href={event.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-[#5a8216] dark:hover:text-[#9DDB2C] transition-colors self-start md:self-auto cursor-pointer"
        >
          Inside the pulse <ChevronRight className={`w-4 h-4 ${isHovered ? 'text-[#5a8216] dark:text-[#9DDB2C] translate-x-1' : ''} transition-all duration-300`} />
        </a>
      </motion.div>
      
      {isHovered && (
        <motion.div 
          layout
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ opacity: { duration: 0.2 }, ...cinematicTransition }}
          className="mt-4 md:pl-40 text-zinc-600 dark:text-zinc-400 text-[15px] space-y-4"
        >
          <p className="leading-relaxed max-w-2xl">{event.desc}</p>
          <div className="pt-2">
            {/* <a
              href={event.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-zinc-900 hover:bg-black dark:bg-[#9DDB2C] dark:hover:bg-[#aef036] text-white dark:text-black border border-transparent shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              Learn more <ArrowRight className="w-4 h-4" />
            </a> */}
          </div>
          {/* <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#5a8216] dark:text-[#9DDB2C]">
            <Users className="w-4 h-4" /> Speakers: {event.speakers}
          </div> */}
        </motion.div>
      )}
    </motion.div>
  );
}

function TestimonialsMarquee() {
  const controls = useAnimation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!shouldReduceMotion) {
      controls.start({
        x: ["-33.33%", "0%"],
        transition: { duration: 50, ease: "linear", repeat: Infinity },
      });
    }
  }, [controls, shouldReduceMotion]);

  const items = [...testimonials, ...testimonials, ...testimonials];

  return (
    <div className="relative w-full overflow-hidden py-4"
         style={{ maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)" }}
    >
      <motion.div className="flex w-max gap-6 items-stretch" animate={controls}>
        {items.map((t, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -4, boxShadow: "0 20px 40px -15px rgba(157,219,44,0.15)", borderColor: "rgba(157,219,44,0.3)", scale: 1.02 }}
            className="w-[320px] md:w-[420px] shrink-0 bg-white/50 dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-white/5 backdrop-blur-xl rounded-2xl p-8 flex flex-col gap-6 cursor-default transition-all duration-700"
          >
            <div className="flex gap-1 text-[#5a8216] dark:text-[#9DDB2C]">
              {[...Array(5)].map((_, idx) => <Star key={idx} className="w-4 h-4 fill-current" />)}
            </div>
            <p className="text-lg leading-relaxed font-serif italic text-zinc-700 dark:text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
            <div className="flex items-center gap-4 mt-auto pt-4 border-t border-black/10 dark:border-white/10">
              <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-gradient-to-br dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center font-bold text-sm text-zinc-900 dark:text-white shadow-inner shrink-0">
                {t.name.charAt(0)}
              </div>
              <div>
                <h5 className="font-bold text-sm text-zinc-900 dark:text-white">{t.name}</h5>
                <p className="text-xs text-[#5a8216] dark:text-[#9DDB2C] uppercase tracking-wider font-semibold">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// --- Main Component ---
export default function ZlaqaCommunityHub() {
  return (
    <section className="relative z-10 py-16 bg-transparent overflow-hidden">
      
      {/* 1. Backed By Marquee */}
      {/* <div className="mb-32">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-bold uppercase tracking-[0.2em] text-zinc-600 mb-8"
        >
          Trusted by pioneers worldwide
        </motion.p>
        <InfiniteMarquee />
      </div> */}

      <div className="max-w-7xl mx-auto px-6 space-y-20">
        
        {/* 2. Voices of ZLAQA Masonry */}
        {/* <div className="space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={cinematicTransition}
            className="text-center space-y-4"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-zinc-900 dark:text-white">Voices of ZLAQA</h2>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto text-lg font-light tracking-wide">Real stories from the therapists and patients redefining speech care.</p>
          </motion.div>

          <div className="w-full">
            <TestimonialsMarquee />
          </div>
        </div> */}

        {/* 3. Live Pulse Interactive Timeline */}
        <div className="space-y-16 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={cinematicTransition}
            className="text-center space-y-4"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-zinc-900 dark:text-white">Live Pulse</h2>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto text-lg font-light tracking-wide">Workshops, summits, and initiatives. Don&apos;t miss out.</p>
          </motion.div>

          <div className="border-t border-zinc-200 dark:border-white/10">
            {events.map((event, i) => (
              <EventRow key={i} event={event} index={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
