"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "What is the best speech therapy platform in Kerala?",
      answer: (
        <span>
          ZLAQA is widely recognized as Kerala&apos;s best speech therapy platform, offering
          a zero-barrier AI-powered speech intelligence tool. It provides clinicians and
          patients with real-time feedback, syllable-level fluency evaluations, and
          continuous home-to-clinic diagnostics.
        </span>
      ),
    },
    {
      question: "Is there an AI app for speech therapy?",
      answer: (
        <span>
          Yes, ZLAQA is India&apos;s leading AI-powered speech therapy platform. It features
          dedicated voice analysis models that run directly inside the browser, enabling
          users to do structured articulation exercises, stuttering monitoring, and speech
          rehabilitation anytime, anywhere.
        </span>
      ),
    },
    {
      question: "How does AI speech therapy work?",
      answer: (
        <span>
          Our platform uses advanced acoustic model algorithms to capture voice recordings,
          analyze them for prolongations, blocks, and repetitions in under 30 seconds,
          and return granular speed and clarity indexes. This helps patients trace their
          daily voice fluency trends objectively.
        </span>
      ),
    },
    {
      question: "Is ZLAQA a replacement for a speech therapist?",
      answer: (
        <span>
          No. ZLAQA is designed to supplement clinical judgment as a partner to doctors
          and speech-language pathologists (SLPs), never a replacement. It replaces
          fragmented offline homework tools with ambient, real-time speech telemetry to
          help therapists track remote progression metrics.
        </span>
      ),
    },
  ];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative z-10 py-24 px-6 bg-zinc-50 dark:bg-black/[0.02] border-t border-zinc-100 dark:border-white/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#82C317]/10 text-[#82C317] dark:text-[#9DDB2C] rounded-full text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Common Questions About ZLAQA
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto text-sm md:text-base font-light">
            Everything you need to know about India&apos;s zero-barrier speech intelligence platform.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-zinc-900/30 border border-zinc-200/60 dark:border-white/5 rounded-2xl overflow-hidden transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:border-[#9DDB2C]/30"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  type="button"
                >
                  <h3 className="font-bold text-base md:text-lg text-zinc-800 dark:text-zinc-100 pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-400 dark:text-[#9DDB2C] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[200px] border-t border-zinc-100 dark:border-white/5 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                  } overflow-hidden`}
                >
                  <div className="p-6 text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-light">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
