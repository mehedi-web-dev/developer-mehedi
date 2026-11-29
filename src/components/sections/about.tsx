"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { getSiteSettings } from "@/services";
import type { SiteSettings } from "@/types";

export interface AboutSectionProps {
  siteSettings?: SiteSettings | null;
  slotRef?: React.Ref<HTMLDivElement>;
}

export function AboutSection({
  siteSettings: initialSettings,
  slotRef,
}: AboutSectionProps = {}) {
  const [settings, setSettings] = React.useState<SiteSettings | null>(initialSettings || null);

  React.useEffect(() => {
    if (!initialSettings) {
      getSiteSettings().then((data) => {
        if (data) setSettings(data);
      });
    }
  }, [initialSettings]);

  const portraitImage =
    settings?.personalInfo?.profileImage?.trim() || "/mehedi-avatar.png";

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Bio & Counters */}
        <div className="lg:col-span-7">
          <span className="text-xs uppercase tracking-widest text-[#0284c7] dark:text-[#00f0ff] font-mono font-semibold block mb-2">
            About Me
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-5">
            Bridging Creative Vision with Engineering Precision
          </h2>
          <p className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed mb-4">
            Over the past 3+ years, I have specialized in WordPress and modern frontend web engineering—delivering more than 80 successful projects for international businesses, creative agencies, and founders.
          </p>
          <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-8">
            Whether building bespoke Elementor Pro layouts, high-converting WooCommerce stores, or lightning-fast web applications with Next.js, React, and TypeScript, my goal is always the same: clean, scalable code and designs that convert.
          </p>

          {/* Animated Counters Grid */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 py-6 border-y border-black/10 dark:border-white/10 mb-8">
            <div>
              <div className="text-3xl sm:text-5xl font-display font-extrabold text-[#0284c7] dark:text-[#00f0ff]">
                <AnimatedCounter from={0} to={3} suffix="+" />
              </div>
              <p className="text-[11px] sm:text-xs md:text-sm text-zinc-500 dark:text-zinc-400 font-medium mt-1">
                Years Experience
              </p>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-display font-extrabold text-[#0284c7] dark:text-[#00f0ff]">
                <AnimatedCounter from={0} to={80} suffix="+" />
              </div>
              <p className="text-[11px] sm:text-xs md:text-sm text-zinc-500 dark:text-zinc-400 font-medium mt-1">
                Projects Completed
              </p>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-display font-extrabold text-[#0284c7] dark:text-[#00f0ff]">
                <AnimatedCounter from={0} to={100} suffix="%" />
              </div>
              <p className="text-[11px] sm:text-xs md:text-sm text-zinc-500 dark:text-zinc-400 font-medium mt-1">
                Client Satisfaction
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              onClick={(e) => {
                if (typeof window !== "undefined" && window.location.pathname === "/") {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  window.history.replaceState(null, "", "/#contact");
                }
              }}
              className="px-6 py-3 rounded-full bg-[#00f0ff] hover:bg-[#38bdf8] text-black font-semibold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Let&apos;s Connect</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <a
              href="mailto:mehedihasan958327@gmail.com"
              className="text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors break-all"
            >
              mehedihasan958327@gmail.com
            </a>
          </div>
        </div>

        {/* Right Column: Slot reserved on Desktop for the 3D Sticky Flipping Card */}
        <div className="lg:col-span-5 flex justify-center items-center">
          {/* Desktop: Slot placeholder measured for pixel-perfect 3D card landing */}
          <div
            ref={slotRef}
            className="hidden lg:block w-[300px] sm:w-[320px] xl:w-[340px] h-[400px] sm:h-[450px] xl:h-[480px] rounded-[28px]"
          />

          {/* Mobile: In-flow Portrait Card with Waving Badge */}
          <div className="lg:hidden relative w-full max-w-[300px] sm:max-w-[320px] h-[380px] sm:h-[420px] rounded-[28px] overflow-hidden border-2 border-black/10 dark:border-white/10 shadow-2xl bg-[#16171a]">
            <img
              src={portraitImage}
              alt="Mehedi Hasan"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute -bottom-2 -left-2 z-20 w-14 h-14 rounded-full bg-[#00f0ff] text-black shadow-2xl border-4 border-white dark:border-[#0c0d0e] flex items-center justify-center font-bold text-2xl select-none">
              👋
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
