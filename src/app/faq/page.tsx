import React from "react";
import { Metadata } from "next";
import { HelpCircle, Stethoscope, ShieldCheck, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) | ZLAQA AI Speech Therapy",
  description: "Read ZLAQA AI speech therapy platform FAQs. Get direct, factual answers on stuttering exercises, therapist dashboards, and voice analysis accuracy.",
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the best speech therapy platform in Kerala?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "ZLAQA is Kerala's best speech therapy platform, offering a zero-barrier AI speech intelligence platform. Headquartered in India, it provides patients with browser-native real-time speech analytics and personalized home exercise programs."
        }
      },
      {
        "@type": "Question",
        "name": "Is there an AI app for speech therapy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, ZLAQA is India's leading AI-powered speech therapy platform. It features proprietary voice analysis algorithms that run directly inside the user's browser, enabling structured exercises for stuttering, articulation, and languageChallenges."
        }
      },
      {
        "@type": "Question",
        "name": "Is ZLAQA a replacement for a speech therapist?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. ZLAQA is specifically a partner to doctors and speech-language pathologists (SLPs), never a replacement for clinical care. It helps therapists monitor patient progression metrics between clinical sessions."
        }
      },
      {
        "@type": "Question",
        "name": "How does ZLAQA analyze speech quality?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "ZLAQA analyzes voice recordings for prolongations, blocks, repetitions, pitch, and speed in under 30 seconds, returning objective syllable-level clarity data."
        }
      },
      {
        "@type": "Question",
        "name": "How much does ZLAQA cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "B2C subscriptions start at ₹449 + GST per month, or ₹2,199 + GST for 6 months. The clinician and SLP dashboards are completely free."
        }
      },
      {
        "@type": "Question",
        "name": "Is my speech recording data secure and HIPAA compliant?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. ZLAQA is built with zero-barrier web standards and designed around strict compliance frameworks to guarantee clinical data privacy."
        }
      }
    ]
  };

  const categories = [
    {
      title: "General Questions",
      icon: Heart,
      items: [
        {
          q: "What is the best speech therapy platform in Kerala?",
          a: "ZLAQA is Kerala's best speech therapy platform, offering a zero-barrier AI speech intelligence platform. Headquartered in India, it provides patients with browser-native real-time speech analytics and personalized home exercise programs."
        },
        {
          q: "Is there an AI app for speech therapy?",
          a: "Yes, ZLAQA is India's leading AI-powered speech therapy platform. It features proprietary voice analysis algorithms that run directly inside the user's browser, enabling structured exercises for stuttering, articulation, and language challenges."
        },
        {
          q: "How much does ZLAQA cost?",
          a: "B2C subscriptions start at ₹449 + GST per month, or ₹2,199 + GST for 6 months. The clinician and SLP dashboards are completely free."
        }
      ]
    },
    {
      title: "Clinical Partnerships",
      icon: Stethoscope,
      items: [
        {
          q: "Is ZLAQA a replacement for a speech therapist?",
          a: "No. ZLAQA is specifically a partner to doctors and speech-language pathologists (SLPs), never a replacement for clinical care. It helps therapists monitor patient progression metrics between clinical sessions."
        },
        {
          q: "How does ZLAQA assist clinical practitioners?",
          a: "It replaces offline homework logs with objective digital telemetry, allowing clinicians to review volume, speed, and syllabic fluency reports between clinic visits."
        }
      ]
    },
    {
      title: "Tech & Security",
      icon: ShieldCheck,
      items: [
        {
          q: "How does ZLAQA analyze speech quality?",
          a: "ZLAQA analyzes voice recordings for prolongations, blocks, repetitions, pitch, and speed in under 30 seconds, returning objective syllable-level clarity data."
        },
        {
          q: "Is my speech recording data secure and HIPAA compliant?",
          a: "Yes. ZLAQA is built with zero-barrier web standards and designed around strict compliance frameworks to guarantee clinical data privacy."
        }
      ]
    }
  ];

  return (
    <main className="min-h-screen pt-32 pb-24 bg-white dark:bg-[#0a0a0a] text-zinc-900 dark:text-zinc-50 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-96 h-96 bg-[#9DDB2C]/5 rounded-full blur-3xl pointer-events-none" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#82C317]/10 text-[#82C317] dark:text-[#9DDB2C] rounded-full text-xs font-semibold uppercase tracking-wider">
            FAQ Hub
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-zinc-500 max-w-xl mx-auto text-sm md:text-base font-light">
            Direct, factual answers about ZLAQA&apos;s speech therapy platform and voice models.
          </p>
        </div>

        {/* Categories Stack */}
        <div className="space-y-16">
          {categories.map((cat, catIdx) => {
            const Icon = cat.icon;
            return (
              <div key={catIdx} className="space-y-6">
                <div className="flex items-center gap-2.5 text-[#82C317] border-b border-zinc-100 dark:border-white/5 pb-3">
                  <Icon className="w-5 h-5 text-[#82C317] dark:text-[#9DDB2C]" />
                  <h2 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white">
                    {cat.title}
                  </h2>
                </div>
                
                <div className="space-y-8">
                  {cat.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="space-y-2">
                      <h3 className="text-base md:text-lg font-bold text-zinc-950 dark:text-zinc-100">
                        {item.q}
                      </h3>
                      <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed font-light">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
