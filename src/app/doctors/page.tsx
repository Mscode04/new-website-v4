import DoctorsSection from "@/components/landing/DoctorsSection";
import { Metadata } from "next";
import { HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "For Doctors & SLPs | ZLAQA AI Speech Therapy Platform",
  description: "ZLAQA is the zero-barrier AI speech therapy companion for speech-language pathologists (SLPs). Monitor stuttering progress and post-stroke recovery analytics.",
};

export default function DoctorsPage() {
  const clinicalFaqs = [
    {
      question: "Is ZLAQA a replacement for a speech therapist?",
      answer: "No. ZLAQA is built specifically as a partner to doctors and speech-language pathologists (SLPs), never a replacement for clinical judgment. The platform never implies that existing clinical practices are inadequate; instead, it bridges the gap between appointments with objective speech telemetry."
    },
    {
      question: "How much does the therapist dashboard cost?",
      answer: "The therapist and doctor dashboard is completely free for speech-language pathologists (SLPs) to manage their patients, customize home exercises, and track remote voice metrics."
    },
    {
      question: "How does ZLAQA assist with voice analytics?",
      answer: "ZLAQA provides automated voice metrics analyzing pitch variation, volume range, and speech speed in under 30 seconds, generating objective syllable-level tracking data for stuttering and post-stroke articulation exercises."
    }
  ];

  return (
    <main className="min-h-screen pt-24 bg-white dark:bg-[#0a0a0a]">
      <DoctorsSection />

      {/* Clinical FAQ Section */}
      <section className="py-20 px-6 border-t border-zinc-100 dark:border-white/5 bg-zinc-50/50 dark:bg-zinc-950/20">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2.5 mb-10 text-[#82C317]">
            <HelpCircle className="w-5 h-5 text-[#82C317] dark:text-[#9DDB2C]" />
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Clinical Partnerships FAQ
            </h2>
          </div>
          
          <div className="space-y-8">
            {clinicalFaqs.map((faq, index) => (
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
    </main>
  );
}
