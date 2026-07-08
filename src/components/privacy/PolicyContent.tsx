export default function PolicyContent() {
  return (
    <section className="pb-32 px-6 max-w-3xl mx-auto relative z-10">
      <div className="space-y-12 text-[#111111]/80 dark:text-[#F8F9FA]/80 leading-relaxed text-lg font-light">
        
        <div className="bg-zinc-50 dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 rounded-3xl hover:border-[#82C317]/30 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 tracking-tight">1. Information We Collect</h2>
          <p className="mb-4">
            We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us. This information may include:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-[#111111]/70 dark:text-[#F8F9FA]/60">
            <li>Name, email address, and phone number</li>
            <li>Voice recordings and audio data (processed securely and temporarily)</li>
            <li>Clinical history provided voluntarily</li>
            <li>Usage metrics and interaction data</li>
          </ul>
        </div>

        <div className="bg-zinc-50 dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 rounded-3xl hover:border-[#82C317]/30 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 tracking-tight">2. Use of Information</h2>
          <p className="mb-4">
            We may use the information we collect about you to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-[#111111]/70 dark:text-[#F8F9FA]/60">
            <li>Provide, maintain, and improve our speech intelligence services</li>
            <li>Perform internal operations, including troubleshooting data errors</li>
            <li>Send you communications, including clinical reports and updates</li>
            <li>Train our AI models (only if explicitly opted-in with anonymized data)</li>
          </ul>
        </div>

        <div className="bg-zinc-50 dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 rounded-3xl hover:border-[#82C317]/30 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 tracking-tight">3. Data Security & HIPAA Compliance</h2>
          <p>
            We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction. All audio processing is handled with strict adherence to HIPAA guidelines, utilizing end-to-end encryption.
          </p>
        </div>

        <div className="bg-zinc-50 dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 rounded-3xl hover:border-[#82C317]/30 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 tracking-tight">4. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at: <a href="mailto:privacy@zlaqa.com" className="text-[#82C317] hover:underline font-medium">privacy@zlaqa.com</a>.
          </p>
        </div>

      </div>
    </section>
  );
}
