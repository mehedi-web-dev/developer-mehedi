"use client";

import * as React from "react";
import { GraduationCap, Briefcase, Award, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export function ExperienceEducationSection() {
  return (
    <section
      id="education-experience"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto border-t border-black/10 dark:border-white/10"
    >
      {/* Section Header */}
      <div className="max-w-2xl mb-14 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/20 text-[#0284c7] dark:text-[#00f0ff] text-xs font-mono font-semibold uppercase tracking-widest mb-3">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Background &amp; Track Record</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-4">
          Education &amp; Professional Experience
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
          A blend of formal academic qualification, continuous professional training, and 1.5+ years of battle-tested freelance engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* ================= COLUMN 1: EDUCATIONAL QUALIFICATION ================= */}
        <div>
          <div className="flex items-center gap-3 mb-8 pb-3 border-b border-black/10 dark:border-white/10">
            <div className="w-10 h-10 rounded-2xl bg-[#00f0ff]/10 text-[#0284c7] dark:text-[#00f0ff] flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-display font-bold text-zinc-900 dark:text-white">
                Educational Qualification
              </h3>
              <span className="text-xs font-mono text-zinc-500">
                Academic Degrees &amp; Professional Diplomas
              </span>
            </div>
          </div>

          <div className="space-y-6">
            {/* Academic 1: Higher Secondary Education */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-lg hover:border-[#00f0ff]/60 transition-all duration-300">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold font-mono">
                  Completed
                </span>
                <span className="text-xs font-mono text-zinc-500 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Higher Secondary (HSC)
                </span>
              </div>
              <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                Higher Secondary Certificate (HSC)
              </h4>
              <p className="text-xs font-mono text-[#0284c7] dark:text-[#00f0ff] mb-3">
                Science &amp; Information Technology
              </p>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Completed secondary and higher secondary education with strong fundamentals in mathematics, computer sciences, and analytical problem-solving.
              </p>
            </div>

            {/* Professional Training 1: Sorobindu */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-lg hover:border-[#00f0ff]/60 transition-all duration-300">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#00f0ff]/10 text-[#0284c7] dark:text-[#00f0ff] text-xs font-semibold font-mono">
                  Certified
                </span>
                <span className="text-xs font-mono text-zinc-500 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  Sorobindu
                </span>
              </div>
              <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                Advanced WordPress Customization &amp; Elementor Pro
              </h4>
              <p className="text-xs font-mono text-[#0284c7] dark:text-[#00f0ff] mb-3">
                Theme Architecture &amp; Dynamic Content
              </p>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                Comprehensive practical specialization in WordPress theme development, Crocoblock JetEngine dynamic data structures, WooCommerce hooks, and custom CSS/JS.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-black/5 dark:border-white/5 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">WordPress Core</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">Elementor Pro</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">WooCommerce</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">Crocoblock</span>
              </div>
            </div>

            {/* Professional Training 2: Programming Hero */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-lg hover:border-[#00f0ff]/60 transition-all duration-300">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 text-xs font-semibold font-mono">
                  Specialization
                </span>
                <span className="text-xs font-mono text-zinc-500 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  Programming Hero
                </span>
              </div>
              <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                Full-Stack Web Development &amp; Modern JavaScript
              </h4>
              <p className="text-xs font-mono text-[#0284c7] dark:text-[#00f0ff] mb-3">
                React, Next.js, Node.js &amp; MongoDB
              </p>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                Intensive full-stack track covering modern ES6+, React 19, Next.js App Router, TypeScript, RESTful backend APIs with Express, and secure database modeling with MongoDB.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-black/5 dark:border-white/5 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">Next.js</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">React 19</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">TypeScript</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">Node &amp; Express</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">MongoDB</span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= COLUMN 2: PROFESSIONAL EXPERIENCE ================= */}
        <div>
          <div className="flex items-center gap-3 mb-8 pb-3 border-b border-black/10 dark:border-white/10">
            <div className="w-10 h-10 rounded-2xl bg-[#00f0ff]/10 text-[#0284c7] dark:text-[#00f0ff] flex items-center justify-center font-bold">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-display font-bold text-zinc-900 dark:text-white">
                Work Experience
              </h3>
              <span className="text-xs font-mono text-zinc-500">
                1.5+ Years of Delivering Client Excellence
              </span>
            </div>
          </div>

          <div className="space-y-6">
            {/* Experience 1: Freelance Web Engineer */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-lg hover:border-[#00f0ff]/60 transition-all duration-300">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#00f0ff]/10 text-[#0284c7] dark:text-[#00f0ff] text-xs font-semibold font-mono">
                  2023 — Present
                </span>
                <span className="text-xs font-mono text-zinc-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Remote / Global
                </span>
              </div>
              <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                Freelance WordPress &amp; Frontend Web Developer
              </h4>
              <p className="text-xs font-mono text-[#0284c7] dark:text-[#00f0ff] mb-3">
                Independent Contractor &amp; Digital Specialist
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00f0ff] shrink-0 mt-0.5" />
                  <span>Delivered 80+ web projects for clients across the Netherlands, US, UK, and Bangladesh with 100% satisfaction.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00f0ff] shrink-0 mt-0.5" />
                  <span>Engineered custom responsive themes, complex Elementor Pro layouts, and WooCommerce checkouts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00f0ff] shrink-0 mt-0.5" />
                  <span>Optimized Core Web Vitals to achieve 90+ PageSpeed scores on both desktop and mobile devices.</span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-black/5 dark:border-white/5 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">Client Delivery</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">WooCommerce</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">Speed Optimization</span>
              </div>
            </div>

            {/* Experience 2: Frontend & Full-Stack Projects */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-lg hover:border-[#00f0ff]/60 transition-all duration-300">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold font-mono">
                  2024 — Present
                </span>
                <span className="text-xs font-mono text-zinc-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Vercel / Cloud
                </span>
              </div>
              <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                Full-Stack Application Developer
              </h4>
              <p className="text-xs font-mono text-[#0284c7] dark:text-[#00f0ff] mb-3">
                Next.js, TypeScript &amp; MongoDB Ecosystem
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00f0ff] shrink-0 mt-0.5" />
                  <span>Architected end-to-end applications including SalonBook (appointment engine with Stripe) and Morning Football Academy.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00f0ff] shrink-0 mt-0.5" />
                  <span>Integrated Better Auth session management, Express REST microservices, and reactive Next.js server components.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00f0ff] shrink-0 mt-0.5" />
                  <span>Implemented Figma-to-code conversions with pixel-perfect Tailwind CSS v4 and Framer Motion interactions.</span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-black/5 dark:border-white/5 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">Next.js 16</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">Stripe Payments</span>
                <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5">MongoDB</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
