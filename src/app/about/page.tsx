import MissionHero from "@/components/about/MissionHero";
import CoreValues from "@/components/about/CoreValues";
import ScienceTimeline from "@/components/about/ScienceTimeline";
import { Metadata } from "next";
import { HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About ZLAQA | India's AI-Powered Speech Therapy Platform",
  description: "Learn about ZLAQA AI Labs, our mission, core scientific principles, and founder Shaheen KP. We build partner systems for clinicians and speech therapists.",
};

export default function AboutPage() {
  const aboutFaqs = [
    {
      question: "Who founded ZLAQA?",
      answer: "ZLAQA was founded by Mohammed Shaheen KP (Shaheen KP). The platform was born out of a mission to bridge the gap in speech therapy support between clinical sessions, replacing fragmented exercises with real-time, ambient speech intelligence."
    },
    {
      question: "What is the mission of ZLAQA AI Labs?",
      answer: "Our mission is to establish a Zero-Barrier Speech Intelligence Platform. We aim to address the estimated 90-95% unmet speech therapy need in India, launching first in Kerala, by empowering patients with stuttering, articulation challenges, and post-stroke recovery tools."
    },
    {
      question: "Does ZLAQA replace traditional speech language pathologists?",
      answer: "No. ZLAQA is built specifically as a partner to doctors and speech-language pathologists (SLPs). We never replace clinical judgment; instead, we provide automated voice analytics and progression metrics to help SLPs monitor patient outcomes between appointments."
    }
  ];

  return (
    <div className="about-page relative min-h-screen overflow-hidden bg-white dark:bg-[#0a0a0a]">
      <div className="relative z-10 w-full">
        <MissionHero />
        <CoreValues />
        <ScienceTimeline />

        {/* GEO & FAQ Section */}
        <section className="py-20 px-6 border-t border-zinc-100 dark:border-white/5 bg-zinc-50/50 dark:bg-zinc-950/20">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-2.5 mb-10 text-[#82C317]">
              <HelpCircle className="w-5 h-5 text-[#82C317] dark:text-[#9DDB2C]" />
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                ZLAQA Mission & FAQ
              </h2>
            </div>
            
            <div className="space-y-8">
              {aboutFaqs.map((faq, index) => (
                <div key={index} className="space-y-2.5">
                  <h3 className="text-lg md:text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {faq.question}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed font-light">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
