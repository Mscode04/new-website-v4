export default function PolicyHeader() {
  return (
    <section className="pt-28 md:pt-32 pb-16 md:pb-20 text-center relative max-w-4xl mx-auto px-6 z-10">
      <div className="inline-flex items-center justify-center space-x-2 bg-[#111111]/5 dark:bg-[#F8F9FA]/5 border border-[#111111]/10 dark:border-[#F8F9FA]/10 px-4 py-1.5 rounded-full text-sm font-bold text-[#82C317] mb-8">
        <span>Legal</span>
      </div>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
        Privacy Policy
      </h1>
      <p className="text-lg md:text-xl text-[#111111]/60 dark:text-[#F8F9FA]/50 font-light max-w-2xl mx-auto">
        We believe in complete transparency. Here is how we handle your data, protect your privacy, and secure your clinical information.
      </p>
    </section>
  );
}
