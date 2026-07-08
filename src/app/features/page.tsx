import FeaturesHero from "@/components/features/FeaturesHero";
import AudienceSegment from "@/components/features/AudienceSegment";
import FeatureGrid from "@/components/features/FeatureGrid";
import ClinicalJourney from "@/components/features/ClinicalJourney";
import { Metadata } from "next";
import { HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Speech Therapy App Features | ZLAQA Zero-Barrier Platform",
  description: "Explore ZLAQA's advanced features. Interactive speech feedback, home-to-clinic tracking, voice analytics, and custom exercises for voice correction.",
};

export default function FeaturesPage() {
  const featureFaqs = [
    {
      question: "How does ZLAQA analyze speech quality?",
      answer: "ZLAQA uses in-browser voice recognition algorithms to evaluate patient speech for blocks, repetitions, and volume ranges. This analysis runs locally in real-time, providing immediate visual feedback."
    },
    {
      question: "What speech challenges does the platform address?",
      answer: "The platform supports users working through stuttering, articulation challenges, post-stroke speech recovery, and other language-fluency patterns, providing personalized homework exercises."
    },
    {
      question: "Can clinics connect their patient dashboards?",
      answer: "Yes. Clinics and schools can integrate their custom dashboards to assign targeted exercises directly to their patients' apps, maintaining continuous alignment between clinic sessions and home training."
    }
  ];

  return (
    <div className="features-page relative min-h-screen overflow-hidden bg-white dark:bg-[#0a0a0a]">
      <div className="relative z-10 w-full pt-32 pb-0">
        <FeaturesHero />
        <AudienceSegment />
        <FeatureGrid />
        <ClinicalJourney />

        {/* Features FAQ Section */}
        <section className="py-20 px-6 border-t border-zinc-100 dark:border-white/5 bg-zinc-50/50 dark:bg-zinc-950/20">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-2.5 mb-10 text-[#82C317]">
              <HelpCircle className="w-5 h-5 text-[#82C317] dark:text-[#9DDB2C]" />
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Features & Technology FAQ
              </h2>
            </div>
            
            <div className="space-y-8">
              {featureFaqs.map((faq, index) => (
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
