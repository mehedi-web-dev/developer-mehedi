"use client";

import * as React from "react";
import { AccordionItem } from "@/components/ui/accordion-item";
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
  },
];

export function ServicesPreviewSection({
  initialServices,
}: ServicesPreviewSectionProps = {}) {
  const [services, setServices] = React.useState<ServiceItem[]>(initialServices || []);
  const [openIndex, setOpenIndex] = React.useState<number>(-1);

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
          }))
      : defaultServices;

  return (
    <section id="services" className="py-14 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Left Column */}
        <div className="md:col-span-5">
          <span className="text-xs uppercase tracking-widest text-[#0284c7] dark:text-[#00f0ff] font-mono font-semibold block mb-2">
            Services &amp; Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-4">
            Smart Web Solutions for Digital Growth
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6">
            A beautiful website is just the beginning. With performance engineering, conversion-focused design, and modern web architecture, we turn passive visitors into loyal clients.
          </p>
        </div>

        {/* Right Column Accordions */}
        <div className="md:col-span-7 border-t border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10">
          {displayServices.map((item, idx) => (
            <AccordionItem
              key={idx}
              number={`0${idx + 1}.`}
              title={item.title}
              subtitle={item.subtitle}
              items={item.items}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
