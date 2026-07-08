import PolicyHeader from "@/components/privacy/PolicyHeader";
import PolicyContent from "@/components/privacy/PolicyContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Compliances | ZLAQA AI",
  description: "Read the privacy policy, HIPAA safeguards, and data compliances of ZLAQA AI. We are dedicated to secure voice and speech clinical records.",
};

export default function PrivacyPage() {
  return (
    <div className="privacy-page relative min-h-screen bg-white dark:bg-[#0a0a0a]">
      <PolicyHeader />
      <PolicyContent />
    </div>
  );
}
