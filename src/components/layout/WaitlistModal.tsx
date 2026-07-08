"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, Mic, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function WaitlistModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpenModal = () => {
      setIsOpen(true);
    };
    window.addEventListener("open-waitlist-modal", handleOpenModal);
    return () => window.removeEventListener("open-waitlist-modal", handleOpenModal);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  const whatsappMessage = "Hello ZLAQA Team, I would like to get in touch with you.";
  const whatsappUrl = `https://wa.me/918089124307?text=${encodeURIComponent(whatsappMessage)}`;
  const loginUrl = siteConfig.authUrls.login;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Modal content card */}
      <div className="relative bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-white/5 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl overflow-hidden z-10 transition-all duration-300">
        {/* Glow effect */}
        <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#9DDB2C]/10 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={handleClose}
          className="absolute right-6 top-6 p-1.5 rounded-full bg-zinc-100 dark:bg-white/5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors text-base font-bold z-20"
          type="button"
          title="Close"
        >
          ✕
        </button>

        <div className="flex flex-col gap-6">
          <div className="pb-4 border-b border-zinc-100 dark:border-white/5">
            <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Get Started with ZLAQA</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
              Connect with our support team or start your free speech assessment directly.
            </p>
          </div>

          <div className="space-y-4">
            {/* Take Free Test Button */}
            <a
              href={loginUrl}
              onClick={handleClose}
              className="flex items-center justify-between p-4 bg-zinc-900 dark:bg-[#9DDB2C] text-white dark:text-zinc-900 rounded-2xl hover:bg-zinc-800 dark:hover:bg-[#8BC91F] transition-all duration-300 shadow-md group hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 dark:bg-zinc-900/10 flex items-center justify-center">
                  <Mic className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-sm">Take Free Test</div>
                  <div className="text-[11px] opacity-70">Analyze your speech in 30s</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            {/* Contact Team Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClose}
              className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/5 text-zinc-800 dark:text-zinc-200 rounded-2xl hover:bg-zinc-100 dark:hover:bg-white/10 transition-all duration-300 group hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-200/50 dark:bg-[#9DDB2C]/10 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-zinc-600 dark:text-[#9DDB2C]" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-sm">Contact Team</div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-normal">Chat with support on WhatsApp</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
