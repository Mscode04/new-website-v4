import React from "react";
import { Metadata } from "next";
import { Check, ShieldCheck, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing Subscription Plans | ZLAQA AI Speech Therapy Platform",
  description: "Explore ZLAQA AI speech therapy subscription plans. Indian pricing starting at ₹449 + GST per month. Free dashboards for doctors and SLPs.",
};

export default function PricingPage() {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "ZLAQA Speech Therapy Subscription",
    "description": "AI-powered speech intelligence and therapy platform subscription.",
    "offers": [
      {
        "@type": "Offer",
        "name": "Monthly Plan",
        "price": "449.00",
        "priceCurrency": "INR",
        "description": "Monthly B2C subscription plan"
      },
      {
        "@type": "Offer",
        "name": "6-Month Plan",
        "price": "2199.00",
        "priceCurrency": "INR",
        "description": "6-month B2C subscription plan"
      }
    ]
  };

  const pricingFaqs = [
    {
      question: "Are there any setup fees or hidden costs?",
      answer: "No. ZLAQA has no setup fees. The plans are simple: ₹449 + GST per month or ₹2,199 + GST for 6 months. Speech-Language Pathologists (SLPs) and clinics can use the therapist dashboard entirely for free."
    },
    {
      question: "How do I choose the best speech therapy subscription plan?",
      answer: "If you are starting your speech recovery journey (for stuttering, articulation, or languageChallenges), the 6-month plan offers the best value to complete continuous therapy exercises. If you need short-term tracking, the monthly plan is ideal."
    },
    {
      question: "Can I cancel my speech therapy subscription anytime?",
      answer: "Yes, you can cancel your subscription inside the mobile app or user dashboard at any time. You will continue to have access to ZLAQA's voice analysis tools until the end of your billing cycle."
    }
  ];

  return (
    <main className="min-h-screen pt-32 pb-24 bg-white dark:bg-[#0a0a0a] text-zinc-900 dark:text-zinc-50 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-[#9DDB2C]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-[#82C317]/5 rounded-full blur-3xl pointer-events-none" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#82C317]/10 text-[#82C317] dark:text-[#9DDB2C] rounded-full text-xs font-semibold uppercase tracking-wider">
            Pricing Plans
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Predictable Plans for Every Voice
          </h1>
          <p className="text-zinc-500 max-w-xl mx-auto text-sm md:text-base font-light">
            Start your AI-powered speech exercises. Zero setup fees, cancel anytime.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20 items-stretch">
          {/* Card 1: Monthly B2C */}
          <div className="bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-white/5 rounded-3xl p-8 flex flex-col justify-between hover:border-[#9DDB2C]/40 transition-all duration-300 relative shadow-sm">
            <div>
              <h2 className="text-xl font-bold mb-2">Monthly Plan</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs font-light mb-6">Ideal for short-term monitoring</p>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl md:text-5xl font-black">₹449</span>
                <span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">+ GST / month</span>
              </div>
              <ul className="space-y-3.5 mb-8">
                {["Unlimited speech evaluations", "Syllable-level stutter analysis", "Articulatory exercises catalog", "HIPAA-secured records store"].map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm font-light text-zinc-600 dark:text-zinc-350">
                    <Check className="w-4.5 h-4.5 text-[#82C317] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="https://ai.zlaqa.com/register/"
              className="block w-full text-center py-3.5 px-6 rounded-2xl border border-zinc-200 dark:border-white/10 hover:bg-zinc-150 dark:hover:bg-white/5 transition-all text-sm font-semibold"
            >
              Get Started
            </a>
          </div>

          {/* Card 2: 6-Month B2C (Featured) */}
          <div className="bg-zinc-50 dark:bg-zinc-900/40 border-2 border-[#9DDB2C] rounded-3xl p-8 flex flex-col justify-between hover:shadow-[0_0_30px_rgba(157,219,44,0.15)] transition-all duration-300 relative shadow-md">
            <div className="absolute top-0 right-8 -translate-y-1/2 px-3 py-1 bg-[#9DDB2C] text-black text-[10px] font-bold uppercase rounded-full tracking-wider">
              Best Value
            </div>
            <div>
              <h2 className="text-xl font-bold mb-2">6-Month Plan</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs font-light mb-6">Perfect for steady voice recovery</p>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl md:text-5xl font-black">₹2,199</span>
                <span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">+ GST / 6 months</span>
              </div>
              <p className="text-xs text-[#82C317] font-semibold mb-6">Save over 15% compared to monthly plan</p>
              <ul className="space-y-3.5 mb-8">
                {["Everything in Monthly", "Custom exercise routines", "Dedicated priority email support", "Detailed 6-month progress charts"].map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm font-light text-zinc-600 dark:text-zinc-350">
                    <Check className="w-4.5 h-4.5 text-[#82C317] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="https://ai.zlaqa.com/register/"
              className="block w-full text-center py-3.5 px-6 rounded-2xl bg-zinc-900 dark:bg-[#9DDB2C] text-white dark:text-zinc-900 hover:bg-black dark:hover:bg-[#8BC91F] transition-all text-sm font-semibold"
            >
              Start 6-Month Plan
            </a>
          </div>

          {/* Card 3: B2B / Doctors */}
          <div className="bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-white/5 rounded-3xl p-8 flex flex-col justify-between hover:border-[#9DDB2C]/40 transition-all duration-300 relative shadow-sm">
            <div>
              <h2 className="text-xl font-bold mb-2">Clinician Dashboard</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs font-light mb-6">Dashboard for Speech Therapists</p>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl md:text-5xl font-black">FREE</span>
                <span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">always free for SLPs</span>
              </div>
              <ul className="space-y-3.5 mb-8">
                {["Manage unlimited patients", "Assign custom homework exercises", "Objective voice analytics tracking", "Direct patient communication"].map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm font-light text-zinc-600 dark:text-zinc-350">
                    <Check className="w-4.5 h-4.5 text-[#82C317] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="https://ai.zlaqa.com/doctor/register/"
              className="block w-full text-center py-3.5 px-6 rounded-2xl border border-zinc-200 dark:border-white/10 hover:bg-zinc-150 dark:hover:bg-white/5 transition-all text-sm font-semibold"
            >
              Sign Up as Doctor
            </a>
          </div>
        </div>

        {/* Security / Compliance Badge */}
        <div className="max-w-md mx-auto text-center p-6 border border-zinc-200/50 dark:border-white/5 rounded-2xl bg-zinc-50/50 dark:bg-zinc-950/20 flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
          <ShieldCheck className="w-8 h-8 text-[#82C317] dark:text-[#9DDB2C]" />
          <div className="text-left">
            <h3 className="font-bold text-sm">HIPAA & GDPR Security Framework</h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-light">All raw audio records are encrypted and compliant.</p>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2.5 mb-10 text-[#82C317]">
            <HelpCircle className="w-5 h-5 text-[#82C317] dark:text-[#9DDB2C]" />
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Pricing FAQs
            </h2>
          </div>
          
          <div className="space-y-8">
            {pricingFaqs.map((faq, index) => (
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

      </div>
    </main>
  );
}
