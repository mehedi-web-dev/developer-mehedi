"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsAppIcon, FacebookIcon } from "@/components/ui/icons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    if (typeof window === "undefined") return;
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="w-full bg-zinc-100 dark:bg-[#0c0d0e] border-t border-black/10 dark:border-white/10 text-zinc-900 dark:text-white pt-14 sm:pt-20 pb-12 sm:pb-16 px-4 sm:px-8 md:px-12 mt-20 relative z-20 transition-colors overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 pb-10 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="text-[11px] sm:text-xs uppercase font-extrabold tracking-widest text-[#0284c7] dark:text-[#00f0ff] mb-2 block font-mono">
              WORDPRESS &amp; FRONTEND DEVELOPER
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-zinc-900 dark:text-white">
              MEHEDI HASAN
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 w-full sm:w-auto">
            <div>
              <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 block mb-1">
                Email :
              </span>
              <a
                href="mailto:mehedihasan958327@gmail.com"
                className="text-sm sm:text-base md:text-lg font-semibold hover:text-[#0284c7] dark:hover:text-[#00f0ff] inline-flex items-center gap-1.5 text-zinc-900 dark:text-white transition-colors break-all sm:break-normal group"
              >
                <span>mehedihasan958327@gmail.com</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#0284c7] dark:text-[#00f0ff]" />
              </a>
            </div>

            <div className="sm:border-l sm:border-black/10 sm:dark:border-white/10 sm:pl-8">
              <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 block mb-1.5">
                Connect :
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.facebook.com/profile.php?id=61595499987155"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] text-zinc-700 dark:text-zinc-300 flex items-center justify-center transition-all duration-200"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/mehedi-web-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:bg-[#00f0ff] hover:text-black hover:border-[#00f0ff] text-zinc-700 dark:text-zinc-300 flex items-center justify-center transition-all duration-200"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mehedi-hasan-dev81/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:bg-[#00f0ff] hover:text-black hover:border-[#00f0ff] text-zinc-700 dark:text-zinc-300 flex items-center justify-center transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/8801318352581"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:bg-[#25D366] hover:text-black hover:border-[#25D366] text-zinc-700 dark:text-zinc-300 flex items-center justify-center transition-all duration-200"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] hover:text-black" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-medium text-zinc-500 dark:text-zinc-400 text-center sm:text-left">
          <p>© Copyright {currentYear}. All Rights Reserved by Mehedi Hasan</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-[#0284c7] dark:hover:text-[#00f0ff] font-semibold underline underline-offset-4 flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              Back to top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
