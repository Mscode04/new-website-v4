"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { handleAuthAction } from "@/config/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <>
      <div className="block sm:hidden min-h-16">&nbsp;</div>

      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-5 px-3 sm:px-4 pointer-events-none">
        <nav
          id="navbar"
          className={`w-full max-w-[1280px] pointer-events-auto transition-all duration-500 ease-in-out bg-white/70 dark:bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] ${
            scrolled ? "navbar-scrolled" : ""
          }`}
        >
          <div className="flex items-center justify-between px-4 sm:px-8 py-4">
            <Link
              href="/"
              className="flex items-center gap-2 group relative z-10 transition-transform hover:scale-105"
            >
              {/* Using a standard img tag to match the original django template exact styling without Next.js Image wrapper issues */}
              <img
                src="/zlaqa-logo.png"
                alt="ZLAQA AI"
                className="h-28 w-auto -my-10 transition-all duration-300 dark:invert"
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden xl:flex flex-1 items-center justify-center gap-6">
              <Link
                href="/"
                className="text-[15px] font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors relative group"
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-[2.5px] bg-[#9DDB2C] rounded-full transition-all group-hover:w-full"></span>
              </Link>
              <Link
                href="/features"
                className="text-[15px] font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors relative group"
              >
                Features
                <span className="absolute -bottom-1 left-0 w-0 h-[2.5px] bg-[#9DDB2C] rounded-full transition-all group-hover:w-full"></span>
              </Link>
        
              <Link
                href="/doctors"
                className="text-[15px] font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors relative group"
              >
                Doctors
                <span className="absolute -bottom-1 left-0 w-0 h-[2.5px] bg-[#9DDB2C] rounded-full transition-all group-hover:w-full"></span>
              </Link>
              <Link
                href="/about"
                className="text-[15px] font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors relative group"
              >
                About Us
                <span className="absolute -bottom-1 left-0 w-0 h-[2.5px] bg-[#9DDB2C] rounded-full transition-all group-hover:w-full"></span>
              </Link>
            </div>

            <div className="hidden xl:flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-100 dark:bg-[#1a1a1a] hover:bg-zinc-200 dark:hover:bg-[#2a2a2a] transition-all"
                title="Toggle Theme"
              >
                <Sun className="w-5 h-5 hidden dark:block text-[#9DDB2C]" />
                <Moon className="w-5 h-5 block dark:hidden text-zinc-600" />
              </button>
               <a
                href="#"
                onClick={(e) => handleAuthAction(e, "login")}
                className="text-[15px] font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
              >
                Login
              </a>
              <a
                href="#"
                onClick={(e) => handleAuthAction(e, "register")}
                className="h-[42px] px-6 text-[15px] font-semibold bg-black/90 dark:bg-[#9DDB2C]/90 text-white dark:text-black backdrop-blur-md border border-white/10 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.3),_inset_0_1px_1px_rgba(255,255,255,0.2)] dark:shadow-[0_8px_20px_-8px_rgba(157,219,44,0.3),_inset_0_1px_1px_rgba(255,255,255,0.4)] hover:bg-black dark:hover:bg-[#9DDB2C] rounded-full transition-all hover:-translate-y-[1px] hover:shadow-[0_12px_25px_-8px_rgba(0,0,0,0.4)] dark:hover:shadow-[0_12px_25px_-8px_rgba(157,219,44,0.5)] flex items-center"
              >
                Get Started
              </a>
            </div>

            <div className="flex items-center gap-3 xl:hidden">
              <button
                onClick={toggleTheme}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-100 dark:bg-[#1a1a1a] hover:bg-zinc-200 dark:hover:bg-[#2a2a2a] transition-all"
                title="Toggle Theme"
              >
                <Sun className="w-5 h-5 hidden dark:block text-[#9DDB2C]" />
                <Moon className="w-5 h-5 block dark:hidden text-zinc-600" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`flex flex-col justify-center items-center gap-[4px] w-[40px] h-[40px] text-black dark:text-white bg-zinc-100 dark:bg-[#1a1a1a] rounded-full active:scale-95 ${
                  mobileMenuOpen ? "menu-open" : ""
                }`}
              >
                <span id="bar-1" className="w-[18px] h-[2px] bg-current rounded-full transition-all duration-300"></span>
                <span id="bar-2" className="w-[18px] h-[2px] bg-current rounded-full transition-all duration-300"></span>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="xl:hidden border-t border-zinc-100 dark:border-[#2a2a2a] p-5 space-y-2">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1a1a1a] rounded-xl"
              >
                Home
              </Link>
              <Link
                href="/features"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1a1a1a] rounded-xl"
              >
                Features
              </Link>
              <Link
                href="/doctors"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1a1a1a] rounded-xl"
              >
                Doctors
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1a1a1a] rounded-xl"
              >
                About Us
              </Link>
               <a
                href="#"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleAuthAction(e, "login");
                }}
                className="block px-4 py-3 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1a1a1a] rounded-xl"
              >
                Login
              </a>
              <a
                href="#"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleAuthAction(e, "register");
                }}
                className="flex w-full h-12 mt-2 bg-black/90 dark:bg-[#9DDB2C]/90 text-white dark:text-black rounded-xl backdrop-blur-md border border-white/10 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.3),_inset_0_1px_1px_rgba(255,255,255,0.2)] dark:shadow-[0_8px_20px_-8px_rgba(157,219,44,0.3),_inset_0_1px_1px_rgba(255,255,255,0.4)] font-semibold items-center justify-center hover:bg-black dark:hover:bg-[#9DDB2C] transition-all active:scale-[0.98]"
              >
                Get Started
              </a>
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
