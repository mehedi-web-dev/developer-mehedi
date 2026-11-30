"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { getSiteSettings } from "@/services";
import type { SiteSettings } from "@/types";

export interface AboutSectionProps {
  siteSettings?: SiteSettings | null;
  hideDesktopSlot?: boolean;
}

export function AboutSection({
  siteSettings: initialSettings,
  hideDesktopSlot = false,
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
    <section id="about" className="py-10 sm:py-14 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto border-t border-black/10 dark:border-white/10 lg:min-h-screen lg:flex lg:items-center overflow-x-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Bio & Counters matching depalm 600px column */}
        <div className="lg:col-span-7 max-w-[600px] w-full">
          <span className="text-xs uppercase tracking-widest text-[#0284c7] dark:text-[#00f0ff] font-mono font-semibold block mb-2">
            About Me
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-5">
            Bridging Creative Vision with Engineering Precision
          </h2>
          <p className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed mb-4">
            Over the past 1.5+ years, I have specialized in WordPress and modern frontend web engineering—delivering more than 80 successful projects for international businesses, creative agencies, and founders.
          </p>
          <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-4">
            Whether building bespoke Elementor Pro layouts, high-converting WooCommerce stores, or lightning-fast web applications with Next.js, React, and TypeScript, my goal is always the same: clean, scalable code and designs that convert.
          </p>

          {/* Programming Journey & Hobbies / Personality */}
          <div className="mb-6 space-y-3 p-4 sm:p-5 rounded-2xl bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
            <div>
              <span className="font-bold text-zinc-900 dark:text-white block font-mono text-[11px] uppercase tracking-wider text-[#0284c7] dark:text-[#00f0ff] mb-1">
                🚀 My Journey
              </span>
              <p className="leading-relaxed">
                My coding journey started with a deep curiosity for how websites function—experimenting with HTML, CSS, and JavaScript. That fascination grew into mastering WordPress architecture, custom Elementor development, and evolving into modern full-stack engineering with Next.js, TypeScript, and MongoDB.
              </p>
            </div>

            <div className="pt-3 border-t border-black/10 dark:border-white/10">
              <span className="font-bold text-zinc-900 dark:text-white block font-mono text-[11px] uppercase tracking-wider text-[#0284c7] dark:text-[#00f0ff] mb-1">
                ⚽ Beyond the Screen
              </span>
              <p className="leading-relaxed mb-2.5">
                When I&apos;m not writing code or debugging databases, I love playing football, discovering new tech trends, enjoying coffee with lo-fi beats, and traveling to peaceful places to recharge creative energy.
              </p>
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px]">
                <span className="px-2.5 py-1 rounded-full bg-white dark:bg-zinc-800 border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300">
                  ⚽ Football &amp; Sports
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white dark:bg-zinc-800 border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300">
                  ✈️ Travel &amp; Nature
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white dark:bg-zinc-800 border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300">
                  📚 Tech Research
                </span>
              </div>
            </div>
          </div>

          {/* Animated Counters Grid */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 py-6 border-y border-black/10 dark:border-white/10 mb-8">
            <div>
              <div className="text-3xl sm:text-5xl font-display font-extrabold text-[#0284c7] dark:text-[#00f0ff]">
                <AnimatedCounter from={0} to={1.5} decimals={1} suffix="+" />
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

        {/* Right Column: Exact 340px width slot for the 3D Sticky Flipping Card on desktop; hidden on mobile */}
        <div className="hidden lg:flex lg:col-span-5 justify-center items-center">
          {!hideDesktopSlot && (
            <div className="w-[340px] h-[476px] pointer-events-none" />
          )}
        </div>
      </div>
    </section>
  );
}
