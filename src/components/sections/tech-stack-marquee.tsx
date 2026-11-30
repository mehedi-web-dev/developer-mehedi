"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Layers,
  ShoppingBag,
  Boxes,
  Atom,
  Zap,
  Sparkles,
  Cpu,
  Server,
  Database,
  Rocket,
  Code2,
  CreditCard,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";

interface TechItem {
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  highlight?: boolean;
}

const ROW_1: TechItem[] = [
  { name: "WordPress", category: "Core CMS", icon: Globe, highlight: true },
  { name: "Elementor Pro", category: "Theme Builder", icon: Layers, highlight: true },
  { name: "WooCommerce", category: "E-Commerce", icon: ShoppingBag, highlight: true },
  { name: "Next.js", category: "App Router", icon: Zap, highlight: true },
  { name: "React 19", category: "Frontend Engine", icon: Atom, highlight: false },
  { name: "TypeScript", category: "Type Safety", icon: Cpu, highlight: false },
  { name: "Tailwind CSS v4", category: "Modern Styling", icon: Sparkles, highlight: true },
  { name: "Crocoblock & JetEngine", category: "Dynamic Content", icon: Boxes, highlight: false },
];

const ROW_2: TechItem[] = [
  { name: "Node.js", category: "Runtime Environment", icon: Server, highlight: false },
  { name: "MongoDB & Mongoose", category: "NoSQL Database", icon: Database, highlight: false },
  { name: "PageSpeed 90+", category: "Speed Optimization", icon: Rocket, highlight: true },
  { name: "Figma to Web", category: "Pixel-Perfect Conversion", icon: Code2, highlight: true },
  { name: "Stripe & PayPal", category: "Secure Checkout", icon: CreditCard, highlight: false },
  { name: "Git & GitHub", category: "Version Control", icon: GithubIcon, highlight: false },
  { name: "Modern JavaScript", category: "ES6+ Architecture", icon: Code2, highlight: false },
  { name: "REST APIs", category: "Backend Architecture", icon: Server, highlight: false },
];

function TechPill({ item }: { item: TechItem }) {
  const Icon = item.icon;

  return (
    <div
      className={`shrink-0 flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300 select-none group cursor-pointer ${
        item.highlight
          ? "bg-white/80 dark:bg-[#131417] border-black/10 dark:border-white/10 hover:border-[#00f0ff] hover:shadow-lg hover:shadow-[#00f0ff]/15 hover:-translate-y-0.5"
          : "bg-white/50 dark:bg-[#111215]/60 border-black/5 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20 hover:bg-white dark:hover:bg-[#151619] hover:-translate-y-0.5"
      }`}
    >
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${
          item.highlight
            ? "bg-[#00f0ff]/10 text-[#0284c7] dark:text-[#00f0ff] border border-[#00f0ff]/20 group-hover:bg-[#00f0ff] group-hover:!text-black dark:group-hover:!text-black group-hover:scale-105"
            : "bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border border-black/5 dark:border-white/5 group-hover:bg-[#00f0ff]/15 group-hover:text-[#0284c7] dark:group-hover:text-[#00f0ff] group-hover:scale-105"
        }`}
      >
        <Icon className="w-4 h-4 stroke-[2]" />
      </div>

      <div>
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-[#0284c7] dark:group-hover:text-[#00f0ff] transition-colors whitespace-nowrap">
            {item.name}
          </span>
          {item.highlight && (
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] shrink-0" />
          )}
        </div>
        <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 block whitespace-nowrap">
          {item.category}
        </span>
      </div>
    </div>
  );
}

export function TechStackMarqueeSection() {
  const [isPaused, setIsPaused] = React.useState(false);

  // Duplicate items for continuous loop
  const row1Repeated = React.useMemo(() => [...ROW_1, ...ROW_1, ...ROW_1], []);
  const row2Repeated = React.useMemo(() => [...ROW_2, ...ROW_2, ...ROW_2], []);

  return (
    <section
      id="tech-stack"
      className="py-14 sm:py-20 border-t border-black/10 dark:border-white/10 relative overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00f0ff]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Container */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/20 text-[#0284c7] dark:text-[#00f0ff] text-xs font-mono font-semibold uppercase tracking-widest mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
          <span>Tech Stack &amp; Tools</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-3">
          Technologies I Work With Every Day
        </h2>

        <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          A carefully curated ecosystem of WordPress builders, modern frontend stacks, and performance tools engineered to ship reliable, high-converting digital products.
        </p>
      </div>

      {/* Infinite Marquee Rows Container */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full flex flex-col gap-4 sm:gap-5 overflow-hidden"
      >
        {/* Left & Right Smooth Edge Fade Overlays */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#f7f8fa] dark:from-[#0c0d0e] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#f7f8fa] dark:from-[#0c0d0e] to-transparent z-10" />

        {/* ================= ROW 1: SCROLLS LEFT ================= */}
        <motion.div
          animate={{ x: isPaused ? undefined : ["0%", "-33.333%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 28,
              ease: "linear",
            },
          }}
          className="flex gap-4 sm:gap-5 w-max"
        >
          {row1Repeated.map((item, idx) => (
            <TechPill key={`row1-${idx}`} item={item} />
          ))}
        </motion.div>

        {/* ================= ROW 2: SCROLLS RIGHT ================= */}
        <motion.div
          animate={{ x: isPaused ? undefined : ["-33.333%", "0%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 32,
              ease: "linear",
            },
          }}
          className="flex gap-4 sm:gap-5 w-max"
        >
          {row2Repeated.map((item, idx) => (
            <TechPill key={`row2-${idx}`} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
