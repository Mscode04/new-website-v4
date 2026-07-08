"use client";

import Image from "next/image";

export default function FloatingWaitlistButton() {
  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("open-waitlist-modal"));
  };

  return (
    <button
      onClick={handleClick}
      title="Contact Us / Take Free Test"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[999] flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-white/10 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.5)] hover:scale-105 active:scale-95 hover:border-[#9DDB2C] dark:hover:border-[#9DDB2C] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#9DDB2C]/50 group"
      aria-label="Contact Us / Take Free Test"
    >
      <Image
        src="/logo-q.png.png"
        alt="Q"
        width={28}
        height={28}
        className="w-5 h-5 sm:w-7 sm:h-7 object-contain transition-transform duration-300 group-hover:rotate-6"
      />
      {/* Subtle green indicator dot */}
      <span className="absolute -top-0.5 -right-0.5 sm:top-0 sm:right-0 flex h-2.5 w-2.5 sm:h-3 sm:w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9DDB2C] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-[#9DDB2C]"></span>
      </span>
    </button>
  );
}
