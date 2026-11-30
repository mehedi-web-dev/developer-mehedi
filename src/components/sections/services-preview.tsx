"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import {
  Globe,
  Layers,
  ShoppingBag,
  ShieldCheck,
  Wrench,
  RefreshCw,
  Code2,
  Check,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { getServices } from "@/services";
import type { ServiceItem } from "@/types";

export interface ServicesPreviewSectionProps {
  initialServices?: ServiceItem[] | null;
}

interface DisplayServiceItem {
  title: string;
  shortDescription: string;
  features: string[];
  technologies: string[];
  icon?: string;
}

const defaultServices: DisplayServiceItem[] = [
  {
    title: "WordPress Website Design & Development",
    shortDescription:
      "Professional, responsive WordPress websites tailored to business goals, high conversions, and seamless user experience.",
    features: [
      "Custom website design & architecture",
      "Responsive layout across all screen sizes",
      "Core WordPress setup & optimization",
      "Client-friendly content management",
      "Essential on-page SEO configuration",
    ],
    technologies: ["WordPress", "Elementor Pro", "HTML5", "CSS3"],
  },
  {
    title: "Elementor Pro Website Design",
    shortDescription:
      "Modern Elementor websites with bespoke layouts, reusable sections, dynamic listings, and lightning speed.",
    features: [
      "Pixel-perfect Figma to Elementor conversion",
      "Landing page & sales funnel design",
      "Custom post types & JetEngine dynamic tags",
      "Mobile-first responsive optimization",
      "Clean, bloat-free design systems",
    ],
    technologies: ["Elementor Pro", "Crocoblock", "Dynamic Content", "Figma"],
  },
  {
    title: "WooCommerce Store Development",
    shortDescription:
      "High-converting WooCommerce stores designed to showcase products, streamline checkout, and scale online revenue.",
    features: [
      "Complete e-commerce store setup",
      "Custom shop & single product page layouts",
      "Cart & friction-free checkout funnels",
      "Stripe, PayPal & payment gateway integration",
      "Dynamic product filters & search",
    ],
    technologies: ["WooCommerce", "Stripe", "Payment Gateways", "Cart Flows"],
  },
  {
    title: "WordPress Malware Removal & Security",
    shortDescription:
      "Manual investigation and clean removal of malware, backdoors, redirects, and comprehensive security hardening.",
    features: [
      "Deep file & database malware investigation",
      "Hidden backdoor & malicious script removal",
      "Blacklist & Google security warning cleanup",
      "Security firewall & login hardening",
      "Automated off-site cloud backup setup",
    ],
    technologies: ["Security Hardening", "Malware Cleanup", "Firewall", "Backups"],
  },
  {
    title: "WordPress Bug Fixing & Troubleshooting",
    shortDescription:
      "Rapid diagnosis and resolution of critical WordPress errors, plugin conflicts, broken layouts, and database issues.",
    features: [
      "Critical PHP & 500 internal server error fixes",
      "Elementor & builder display conflict resolution",
      "Theme, plugin & database repair",
      "Contact form & email delivery troubleshooting",
      "Broken link & redirect fixing",
    ],
    technologies: ["Bug Fixing", "PHP Debugging", "Plugin Conflicts", "Database"],
  },
  {
    title: "Website Redesign, Migration & Optimization",
    shortDescription:
      "Transforming outdated sites into sleek, modern web experiences with zero-downtime server and domain migrations.",
    features: [
      "Modern UI/UX redesign & modernization",
      "Zero-downtime hosting & domain migration",
      "Core Web Vitals & 90+ PageSpeed speedup",
      "Database cleanup & image optimization",
      "SEO preservation & 301 redirect mapping",
    ],
    technologies: ["PageSpeed 90+", "Server Migration", "Core Web Vitals", "SEO"],
  },
];

function getServiceIcon(title: string, iconName?: string) {
  const lower = (iconName || title).toLowerCase();
  if (lower.includes("security") || lower.includes("malware")) return ShieldCheck;
  if (lower.includes("woo") || lower.includes("commerce") || lower.includes("store")) return ShoppingBag;
  if (lower.includes("elementor") || lower.includes("layout")) return Layers;
  if (lower.includes("bug") || lower.includes("troubleshoot") || lower.includes("fix")) return Wrench;
  if (lower.includes("migration") || lower.includes("redesign") || lower.includes("optimization")) return RefreshCw;
  if (lower.includes("frontend") || lower.includes("react") || lower.includes("next")) return Code2;
  return Globe;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function ServicesPreviewSection({
  initialServices,
}: ServicesPreviewSectionProps = {}) {
  const [services, setServices] = React.useState<ServiceItem[]>(initialServices || []);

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
            shortDescription: s.shortDescription || s.description,
            features: s.features || [],
            technologies: s.technologies || [],
            icon: s.icon,
          }))
      : defaultServices;

  return (
    <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/10 dark:border-white/10">
      {/* Header Lockup */}
      <div className="max-w-3xl mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/20 text-[#0284c7] dark:text-[#00f0ff] text-xs font-mono font-semibold uppercase tracking-widest mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
          <span>Services &amp; Expertise</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-4">
          Smart Web Solutions for Digital Growth
        </h2>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
          From custom WordPress development to complex technical troubleshooting, each service is delivered with clean architecture, conversion-focused design, and guaranteed fast delivery.
        </p>
      </div>

      {/* Modern Bento Cards Grid (No Accordion / No FAQ collapse) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        {displayServices.map((service, idx) => {
          const IconComponent = getServiceIcon(service.title, service.icon);
          const number = `0${idx + 1}`;

          return (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#121316] border border-black/10 dark:border-white/10 hover:border-[#00f0ff]/50 transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-[#00f0ff]/10 flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle Ambient Hover Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#00f0ff]/10 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div>
                {/* Top Header: Number & Glowing Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#00f0ff]/10 text-[#0284c7] dark:text-[#00f0ff] border border-[#00f0ff]/20 flex items-center justify-center group-hover:bg-[#00f0ff] group-hover:text-black group-hover:scale-105 transition-all duration-300 shadow-sm">
                    <IconComponent className="w-6 h-6 stroke-[2]" />
                  </div>
                  <span className="font-mono text-xs font-bold text-zinc-400 dark:text-zinc-600 group-hover:text-[#0284c7] dark:group-hover:text-[#00f0ff] transition-colors">
                    {number}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-snug mb-3 group-hover:text-[#0284c7] dark:group-hover:text-[#00f0ff] transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {service.shortDescription}
                </p>

                {/* Feature Checklist */}
                {service.features && service.features.length > 0 && (
                  <div className="space-y-2.5 pt-4 border-t border-black/5 dark:border-white/5 mb-6">
                    {service.features.map((feature, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-start gap-2.5 text-xs text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#00f0ff]/15 flex items-center justify-center text-[#0284c7] dark:text-[#00f0ff] shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom: Stack Pills & CTA Link */}
              <div className="pt-4 border-t border-black/5 dark:border-white/5">
                {service.technologies && service.technologies.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 mb-5">
                    {service.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-[10px] font-medium text-zinc-600 dark:text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <a
                  href="/#contact"
                  onClick={(e) => {
                    if (typeof window !== "undefined" && window.location.pathname === "/") {
                      e.preventDefault();
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                      window.history.replaceState(null, "", "/#contact");
                    }
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#00f0ff] hover:text-black hover:border-[#00f0ff] border border-black/10 dark:border-white/10 text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center justify-center gap-1.5 transition-all duration-200 group/btn cursor-pointer"
                >
                  <span>Book This Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bottom CTA Banner */}
      <div className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-3xl bg-zinc-100 dark:bg-[#121316] border border-black/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <h4 className="text-lg sm:text-xl font-display font-extrabold text-zinc-900 dark:text-white mb-1">
            Need a custom solution or urgent website fix?
          </h4>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Tell me about your project requirements and receive a clear scope and quote within 24 hours.
          </p>
        </div>
        <a
          href="/#contact"
          onClick={(e) => {
            if (typeof window !== "undefined" && window.location.pathname === "/") {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              window.history.replaceState(null, "", "/#contact");
            }
          }}
          className="px-6 py-3 rounded-full bg-[#00f0ff] hover:bg-[#38bdf8] text-black text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-md shadow-[#00f0ff]/20 shrink-0 flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-black" />
          <span>Get a Free Quote</span>
        </a>
      </div>
    </section>
  );
}
