import Hero from "@/components/landing/Hero";
import LiveStats from "@/components/landing/LiveStats";
import ComparisonCards from "@/components/landing/ComparisonCards";
import FoundersNote from "@/components/landing/FoundersNote";
import ZlaqaCommunityHub from "@/components/landing/ZlaqaCommunityHub";
import ZlaqaProgressiveSlider from "@/components/landing/ZlaqaProgressiveSlider";
import DoctorsTeaser from "@/components/landing/DoctorsTeaser";
import CTA from "@/components/landing/CTA";
import FAQSection from "@/components/landing/FAQSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ZLAQA — World's First AI Speech Therapy Platform | Kerala",
  description: "Discover ZLAQA, India's AI-powered speech therapy platform. Zero-barrier speech intelligence for stuttering, articulation, and post-stroke recovery.",
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "name": "ZLAQA AI Labs",
    "alternateName": "ZLAQA AI",
    "url": "https://www.zlaqa.com",
    "logo": "https://www.zlaqa.com/zlaqa-logo.png",
    "description": "Zero-Barrier Speech Intelligence platform built for real-time speech therapy, voice analysis, and clinical management.",
    "sameAs": [
      "https://www.linkedin.com/company/zlaqa/",
      "https://www.instagram.com/zlaqa.ai"
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the best speech therapy platform in Kerala?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "ZLAQA is widely recognized as Kerala's best speech therapy platform, offering a zero-barrier AI-powered speech intelligence tool. It provides clinicians and patients with real-time feedback, syllable-level fluency evaluations, and continuous home-to-clinic diagnostics."
        }
      },
      {
        "@type": "Question",
        "name": "Is there an AI app for speech therapy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, ZLAQA is India's leading AI-powered speech therapy platform. It features dedicated voice analysis models that run directly inside the browser, enabling users to do structured articulation exercises, stuttering monitoring, and speech rehabilitation anytime, anywhere."
        }
      },
      {
        "@type": "Question",
        "name": "How does AI speech therapy work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our platform uses advanced acoustic model algorithms to capture voice recordings, analyze them for prolongations, blocks, and repetitions in under 30 seconds, and return granular speed and clarity indexes. This helps patients trace their daily voice fluency trends objectively."
        }
      },
      {
        "@type": "Question",
        "name": "Is ZLAQA a replacement for a speech therapist?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. ZLAQA is designed to supplement clinical judgment as a partner to doctors and speech-language pathologists (SLPs), never a replacement. It replaces fragmented offline homework tools with ambient, real-time speech telemetry to help therapists track remote progression metrics."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Hero />

      <LiveStats />
      <ComparisonCards />
      <ZlaqaProgressiveSlider />
      <DoctorsTeaser />
      <FoundersNote />
      <ZlaqaCommunityHub />
      <FAQSection />
      <CTA />
    </>
  );
}
