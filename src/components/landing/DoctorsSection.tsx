"use client";

import { motion } from "framer-motion";
import { handleAuthAction } from "@/config/site";
import {
  UserPlus,
  Stethoscope,
  Activity,
  BarChart3,
  TrendingUp,
  Search,
  Heart,
  Wifi,
  Bot,
  Zap,
  type LucideIcon,
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

// ─── Data ──────────────────────────────────────────────────────────────────────
const benefits: Benefit[] = [
  { icon: Activity,   title: "Continuous monitoring",       description: "Track patient speech quality 24/7, not just during clinical sessions." },
  { icon: BarChart3,  title: "Data-driven insights",        description: "Rich analytics and trend charts grounded in objective voice biomarkers." },
  { icon: TrendingUp, title: "Beyond-clinic progress",      description: "Measure real-life improvements that never surface inside your clinic walls." },
  { icon: Search,     title: "Early pattern detection",     description: "Surface subtle anomalies weeks before they escalate into clinical issues." },
  { icon: Heart,      title: "Patient engagement",          description: "Patients who see their data daily stay motivated and adhere to plans." },
  { icon: Wifi,       title: "Remote capabilities",         description: "Serve patients across geographies without sacrificing clinical precision." },
  { icon: Bot,        title: "AI-assisted support",         description: "Let ZLAQA's AI handle routine analysis so you focus on clinical judgment." },
  { icon: Zap,        title: "Faster assessments",          description: "Cut intake and scoring time dramatically with automated reporting." },
];

const stats = [
  { value: "2.4×", label: "Faster assessment" },
  { value: "89%", label: "Engagement rate" },
  { value: "60%", label: "Less manual reporting" },
  { value: "24/7", label: "Continuous monitoring" },
];

// ─── Reusable Reveal wrapper ───────────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: direction === "up" ? 20 : 0,
        x: direction === "left" ? -20 : direction === "right" ? 20 : 0,
      }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

// ─── Grid stagger variants ─────────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const statVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

// ─── Component ─────────────────────────────────────────────────────────────────
export default function DoctorsSection() {
  return (
    <section className="relative z-10 py-24 px-6 bg-transparent">
      <div className="max-w-6xl mx-auto space-y-16">

        {/* ── Two-column hero grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left column */}
          <div className="flex flex-col gap-8">

            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 bg-brand-green/10 text-[#5a8216] dark:text-brand-green px-3 py-1.5 rounded-full text-sm font-semibold self-start">
                <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                For doctors
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-black dark:text-[#f5f5f5] leading-[1.08]">
                Why choose ZLAQA<br className="hidden md:block" /> as a doctor?
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                ZLAQA gives you clinic-grade speech intelligence between sessions — continuous, objective, and effortlessly integrated into your workflow. Stop flying blind between appointments.
              </p>
            </Reveal>

            {/* Stats 2×2 */}
            <motion.div
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  variants={statVariants}
                  className="bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] rounded-2xl p-5 flex flex-col gap-1"
                >
                  <span className="text-3xl font-black tracking-tighter text-[#5a8216] dark:text-[#9DDB2C]">{s.value}</span>
                  <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{s.label}</span>
                </motion.div>
              ))}
            </motion.div>

            <Reveal delay={0.36}>
              <motion.a
                href="#"
                onClick={(e) => handleAuthAction(e, "doctorRegister")}
                className="inline-flex items-center gap-2 h-13 px-8 py-3.5 rounded-full bg-brand-green text-black font-semibold text-[15px] shadow-[0_0_24px_rgba(157,219,44,0.35)] hover:bg-brand-green-hover hover:shadow-[0_0_36px_rgba(157,219,44,0.5)] transition-all duration-300 self-start"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <UserPlus className="w-5 h-5" />
                Join as a ZLAQA doctor
              </motion.a>
            </Reveal>

          </div>

          {/* Right column — benefit cards 2×4 */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.title}
                  variants={cardVariants}
                  whileHover={{ y: -3, borderColor: "rgba(157,219,44,0.5)" }}
                  transition={{ duration: 0.2 }}
                  className="group bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl p-5 flex flex-col gap-3 backdrop-blur-sm cursor-default"
                >
                  <div className="w-9 h-9 rounded-xl bg-brand-green/15 dark:bg-brand-green/20 flex items-center justify-center shrink-0">
                    <Icon className="w-4.5 h-4.5 text-[#5a8216] dark:text-brand-green" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-black dark:text-[#f5f5f5] mb-1">{b.title}</h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{b.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>

        {/* ── Bottom CTA banner ── */}
        <Reveal delay={0.1}>
          <div className="bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-lg">
              <h3 className="text-2xl md:text-3xl font-bold tracking-tighter text-black dark:text-[#f5f5f5]">
                Ready to transform your practice?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Join a growing network of clinicians using real-time AI intelligence to deliver better outcomes for their patients.
              </p>
            </div>
            <motion.a
              href="#"
              onClick={(e) => handleAuthAction(e, "doctorRegister")}
              className="inline-flex items-center gap-2 h-12 px-7 rounded-full border-2 border-brand-green text-[#5a8216] dark:text-brand-green font-semibold text-[15px] hover:bg-brand-green/10 transition-all duration-300 shrink-0"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <Stethoscope className="w-5 h-5" />
              Join as a ZLAQA doctor
            </motion.a>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
