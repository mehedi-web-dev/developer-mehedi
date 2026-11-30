"use client";

import * as React from "react";
import { Download, FileText, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, FacebookIcon } from "@/components/ui/icons";
import type { SiteSettings } from "@/types";

export interface HeroSectionProps {
  siteSettings?: SiteSettings | null;
  hideDesktopCard?: boolean;
}

export function HeroSection({
  siteSettings,
  hideDesktopCard = false,
}: HeroSectionProps = {}) {
  const profileImage =
    siteSettings?.personalInfo?.profileImage?.trim() || "/mehedi-avatar.png";

  const resumeUrl =
    siteSettings?.personalInfo?.resumeUrl?.trim() ||
    "https://drive.google.com/file/d/1x1PPCaQQKWs1ShuUL5hbd256XHmVhja1/view?usp=sharing";

  return (
    <section
      id="hero"
      className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-0 lg:pb-0 flex flex-col justify-center lg:min-h-screen overflow-x-hidden"
    >
      {/* 3-Column Desktop Horizontal Lockup matching Framer Reference */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-4 lg:gap-6 xl:gap-8">
        {/* ================= LEFT COLUMN: MEHEDI HASAN + DIGITAL ================= */}
        <div className="flex flex-col items-center lg:items-end text-center lg:text-right select-none z-10 min-w-0">
          <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-zinc-700 dark:text-white/90 uppercase mb-2 block whitespace-nowrap">
            Mehedi Hasan
          </span>
          <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[clamp(3rem,4.5vw,4.8rem)] font-display font-extrabold tracking-tighter text-zinc-900 dark:text-white uppercase leading-[0.88] whitespace-nowrap">
            DIGITAL
          </h1>
        </div>

        {/* ================= CENTER COLUMN: PORTRAIT CARD SLOT (340px) ================= */}
        <div className="flex justify-center items-center relative z-20 my-4 lg:my-0 shrink-0">
          {hideDesktopCard ? (
            <>
              {/* Desktop: Slot reserved for the 3D Sticky Flipping Card */}
              <div className="hidden lg:block w-[340px] h-[476px] pointer-events-none" />
              {/* Mobile: In-flow Portrait Card with Cyan Waving Badge */}
              <div className="lg:hidden relative w-[260px] xs:w-[280px] sm:w-[310px] h-[360px] xs:h-[400px] sm:h-[430px] rounded-[20px] overflow-hidden border-2 border-black/10 dark:border-white/10 shadow-2xl bg-[#16171a]">
                <img
                  src={profileImage}
                  alt="Mehedi Hasan"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute -bottom-2 -left-2 w-14 h-14 rounded-full bg-[#00f0ff] text-black flex items-center justify-center text-2xl shadow-xl border-2 border-white dark:border-[#0c0d0e]">
                  👋
                </div>
              </div>
            </>
          ) : (
            <div className="relative w-[340px] h-[476px] rounded-[20px] overflow-hidden border-2 border-black/10 dark:border-white/10 shadow-2xl bg-[#16171a]">
              <img
                src={profileImage}
                alt="Mehedi Hasan"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute -bottom-2 -left-2 w-14 h-14 rounded-full bg-[#00f0ff] text-black flex items-center justify-center text-2xl shadow-xl border-2 border-white dark:border-[#0c0d0e]">
                👋
              </div>
            </div>
          )}
        </div>

        {/* ================= RIGHT COLUMN: DEVELOPER + SUBTITLE + RESUME & SOCIAL ================= */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left select-none z-10 min-w-0">
          <h2 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[clamp(3rem,4.5vw,4.8rem)] font-display font-extrabold tracking-tighter text-zinc-900 dark:text-white uppercase leading-[0.88] whitespace-nowrap">
            DEVELOPER
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-xs mt-3 sm:mt-4">
            WordPress / Elementor / React &amp; Next.js development specialist
          </p>

          {/* Action Row: Resume Download CTA & Social Links */}
          <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 select-auto">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00f0ff] hover:bg-[#38bdf8] text-black font-semibold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#00f0ff]/20 group cursor-pointer"
            >
              <Download className="w-4 h-4 stroke-[2.5] transition-transform group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </a>

            {/* Quick Social Links */}
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/mehedi-web-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-[#00f0ff] hover:text-[#00f0ff] flex items-center justify-center text-zinc-700 dark:text-zinc-300 transition-all"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/mehedi-hasan-dev81/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-[#00f0ff] hover:text-[#00f0ff] flex items-center justify-center text-zinc-700 dark:text-zinc-300 transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61595499987155"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-[#1877F2] hover:text-[#1877F2] flex items-center justify-center text-zinc-700 dark:text-zinc-300 transition-all"
                aria-label="Facebook Profile"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
