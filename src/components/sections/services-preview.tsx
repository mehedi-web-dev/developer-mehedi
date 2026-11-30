"use client";

import * as React from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Plus, Minus, Check, ArrowRight, Sparkles } from "lucide-react";
import { getServices } from "@/services";
import type { ServiceItem } from "@/types";

export interface ServicesPreviewSectionProps {
  initialServices?: ServiceItem[] | null;
}

const defaultServices = [
  {
    title: "WordPress Website Design & Development",
    subtitle:
      "Professional, responsive WordPress websites tailored to business goals and user experience.",
    items: [
      "Custom website design",
      "Responsive layouts",
      "WordPress setup",
      "Content management",
      "Essential SEO setup",
    ],
    technologies: ["WordPress", "Elementor Pro", "HTML5", "CSS3"],
  },
  {
    title: "Elementor Pro Website Design",
    subtitle:
      "Modern Elementor websites with custom layouts, reusable sections, and responsive design.",
    items: [
      "Custom Elementor layouts",
      "Landing page design",
      "Theme customization",
      "Responsive optimization",
      "Design refinement",
    ],
    technologies: ["Elementor Pro", "Dynamic Tags", "Crocoblock", "Figma to Web"],
  },
  {
    title: "WooCommerce Store Development",
    subtitle:
      "Professional WooCommerce stores designed to showcase products and support online sales.",
    items: [
      "Store setup",
      "Product configuration",
      "Shop and product page design",
      "Cart and checkout customization",
      "Responsive optimization",
    ],
    technologies: ["WooCommerce", "Stripe", "Checkout Funnels", "Speed Optimization"],
  },
  {
    title: "WordPress Malware Removal & Security",
    subtitle:
      "Manual WordPress malware investigation, malicious code removal, and security cleanup.",
    items: [
      "Malware investigation",
      "Backdoor identification",
      "Malicious file removal",
      "Database inspection",
      "Security hardening",
    ],
    technologies: ["Security Audit", "Malware Cleanup", "Firewall", "Hardening"],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const listVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.08,
    },
  },
};

const listItemVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.25, ease: "easeOut" },
  },
};

export function ServicesPreviewSection({
  initialServices,
}: ServicesPreviewSectionProps = {}) {
  const [services, setServices] = React.useState<ServiceItem[]>(initialServices || []);
  const [openIndex, setOpenIndex] = React.useState<number>(0);

  React.useEffect(() => {
    if (!initialServices || initialServices.length === 0) {
      getServices({ limit: 100 })
        .then((res) => {
          if (res?.services && res.services.length > 0) {
            setServices(res.services);
          }
        })
        .catch((err) => {
          console.error("[ServicesPreviewSection] Failed to fetch services:", err);
        });
    }
  }, [initialServices]);

  const displayServices =
    services.length > 0
      ? services
          .filter((s) => s.published !== false)
          .map((s) => ({
            title: s.title,
            subtitle: s.shortDescription || s.description,
            items: s.features || [],
            technologies: s.technologies || [],
          }))
      : defaultServices;

  return (
    <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* ================= LEFT COLUMN: STICKY CONTEXT & CTA ================= */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/20 text-[#0284c7] dark:text-[#00f0ff] text-xs font-mono font-semibold uppercase tracking-widest mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
            <span>Services &amp; Expertise</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-4">
            Smart Web Solutions for Digital Growth
          </h2>

          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
            A beautiful website is just the beginning. With performance engineering, conversion-focused design, and modern web architecture, we turn passive visitors into loyal clients.
          </p>

          <a
            href="/#contact"
            onClick={(e) => {
              if (typeof window !== "undefined" && window.location.pathname === "/") {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                window.history.replaceState(null, "", "/#contact");
              }
            }}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#00f0ff] hover:bg-[#38bdf8] text-black text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-lg shadow-[#00f0ff]/20 hover:shadow-[#00f0ff]/40 group cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-black" />
          </a>
        </div>

        {/* ================= RIGHT COLUMN: ANIMATED ACCORDION CARDS ================= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="lg:col-span-7 space-y-4"
        >
          {displayServices.map((item, idx) => {
            const isOpen = openIndex === idx;
            const number = `0${idx + 1}.`;

            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`relative rounded-2xl transition-all duration-300 border overflow-hidden ${
                  isOpen
                    ? "bg-white dark:bg-[#131417] border-[#00f0ff]/40 shadow-xl dark:shadow-2xl dark:shadow-black/60"
                    : "bg-white/40 dark:bg-[#111215]/40 border-black/5 dark:border-white/5 hover:border-black/15 dark:hover:border-white/15 hover:bg-white/70 dark:hover:bg-[#141518]"
                }`}
              >
                {/* Active Neon Cyan Left Indicator Bar */}
                {isOpen && (
                  <motion.div
                    layoutId="activeServiceGlow"
                    className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[#00f0ff] shadow-[0_0_12px_#00f0ff]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}

                {/* Clickable Header Button */}
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-5 sm:p-6 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                >
                  <div className="flex items-center gap-4 sm:gap-6 pr-4">
                    <span
                      className={`font-mono text-sm sm:text-base font-bold transition-colors ${
                        isOpen
                          ? "text-[#0284c7] dark:text-[#00f0ff]"
                          : "text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-800 dark:group-hover:text-zinc-200"
                      }`}
                    >
                      {number}
                    </span>
                    <h3
                      className={`text-base sm:text-lg lg:text-xl font-bold transition-all duration-200 ${
                        isOpen
                          ? "text-zinc-900 dark:text-white translate-x-1"
                          : "text-zinc-800 dark:text-zinc-200 group-hover:text-black dark:group-hover:text-white group-hover:translate-x-1"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Animated Circular Toggle Button */}
                  <motion.div
                    animate={{
                      rotate: isOpen ? 180 : 0,
                      backgroundColor: isOpen ? "#00f0ff" : "transparent",
                      color: isOpen ? "#000000" : "currentColor",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "border-[#00f0ff]"
                        : "border-black/15 dark:border-white/15 text-zinc-500 dark:text-zinc-400 group-hover:border-[#0284c7] dark:group-hover:border-[#00f0ff] group-hover:text-black dark:group-hover:text-white"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[2.5]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                    )}
                  </motion.div>
                </button>

                {/* Animated Dropdown Content with Staggered Checkmarks */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-black/5 dark:border-white/5">
                        {item.subtitle && (
                          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4 pl-8 sm:pl-10">
                            {item.subtitle}
                          </p>
                        )}

                        {/* Staggered Feature Bullet Points */}
                        {item.items && item.items.length > 0 && (
                          <motion.ul
                            variants={listVariants}
                            initial="hidden"
                            animate="visible"
                            className="space-y-2.5 pl-8 sm:pl-10"
                          >
                            {item.items.map((feature, fIdx) => (
                              <motion.li
                                key={fIdx}
                                variants={listItemVariants}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400"
                              >
                                <span className="mt-0.5 w-4 h-4 rounded-full bg-[#00f0ff]/20 dark:bg-[#00f0ff]/15 flex items-center justify-center text-[#0284c7] dark:text-[#00f0ff] shrink-0">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </span>
                                <span>{feature}</span>
                              </motion.li>
                            ))}
                          </motion.ul>
                        )}

                        {/* Technologies Tags (if available) */}
                        {item.technologies && item.technologies.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 mt-5 pt-4 border-t border-black/5 dark:border-white/5 pl-8 sm:pl-10">
                            <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mr-1">
                              Stack:
                            </span>
                            {item.technologies.map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-2.5 py-0.5 rounded-md bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
