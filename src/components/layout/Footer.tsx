"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { handleAuthAction } from "@/config/site";

export default function Footer() {
  return (
    <footer className="relative z-20 bg-black text-white border-t border-zinc-800 pt-12 md:pt-16 pb-10 md:pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-12 mb-12 md:mb-14">
          <div className="lg:col-span-2 space-y-5 md:space-y-6">
            <Image
              src="/zlaqa-logo-white.png"
              alt="ZLAQA AI"
              width={160}
              height={96}
              className="h-24 w-auto -my-8 -ml-5 transition-all duration-300"
            />
            <p className="text-zinc-400 max-w-sm text-sm md:text-base leading-relaxed">
              Zero-Barrier Speech Intelligence Platform.
            </p>
            <div className="flex flex-col gap-3.5 pt-3 md:pt-4 text-zinc-400 text-sm md:text-base">
              <div className="flex items-center gap-3.5 hover:text-[#9DDB2C] transition-colors duration-200 cursor-pointer">
                <Mail className="w-4 h-4 shrink-0" />
                <span>support@zlaqa.com</span>
              </div>
              <div className="flex items-center gap-3.5 hover:text-[#9DDB2C] transition-colors duration-200 cursor-pointer">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Kozhikode, Kerala, India</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-5 text-sm tracking-wide uppercase text-zinc-300">
              Product
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  href="#"
                  onClick={(e) => handleAuthAction(e, "login")}
                  className="inline-block hover:text-[#9DDB2C] transition-colors duration-200"
                >
                  Free Speech Test
                </a>
              </li>
              <li>
                <a
                  href="https://community.zlaqa.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:text-[#9DDB2C] transition-colors duration-200"
                >
                  Community
                </a>
              </li>
              <li>
                <Link
                  href="/features"
                  className="inline-block hover:text-[#9DDB2C] transition-colors duration-200"
                >
                  Features
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-5 text-sm tracking-wide uppercase text-zinc-300">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <Link
                  href="/about"
                  className="inline-block hover:text-[#9DDB2C] transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block hover:text-[#9DDB2C] transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="https://ai.zlaqa.com/privacy-policy/"
                  className="inline-block hover:text-[#9DDB2C] transition-colors duration-200"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="https://ai.zlaqa.com/terms-and-conditions/"
                  className="inline-block hover:text-[#9DDB2C] transition-colors duration-200"
                >
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-5 text-sm tracking-wide uppercase text-zinc-300">
              Social
            </h4>
            <div className="flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com/company/zlaqa/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 text-white/90 hover:text-white hover:bg-zinc-800 hover:border-zinc-700 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DDB2C]/60"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 block shrink-0"
                  aria-hidden="true"
                >
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.48 1s2.5 1.12 2.5 2.5zM.5 8h4V24h-4V8zm7 0h3.8v2.2h.1c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-7.8c0-1.86-.03-4.25-2.59-4.25-2.6 0-3 2.03-3 4.11V24h-4V8z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/zlaqa.ai?igsh=Y2JkdmR1NWdkaTZm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 text-white/90 hover:text-white hover:bg-zinc-800 hover:border-zinc-700 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DDB2C]/60"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  className="w-5 h-5 block shrink-0"
                  aria-hidden="true"
                >
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5"></rect>
                  <circle cx="12" cy="12" r="4"></circle>
                  <circle cx="17.5" cy="6.5" r="1"></circle>
                </svg>
              </a>
              <a
                href="https://wa.me/918089124307"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 text-white/90 hover:text-white hover:bg-zinc-800 hover:border-zinc-700 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DDB2C]/60"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 block shrink-0"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.706 1.459h.008c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-800 pt-6 md:pt-7 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 md:gap-3.5 text-zinc-500 text-sm">
          <p className="leading-relaxed">
            &copy; 2025 ZLAQA AI Labs Private Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="https://ai.zlaqa.com/privacy-policy/"
              className="hover:text-white transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="https://ai.zlaqa.com/terms-and-conditions/"
              className="hover:text-white transition-colors duration-200"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
