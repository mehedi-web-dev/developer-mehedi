"use client";

import * as React from "react";
import { AccordionItem } from "@/components/ui/accordion-item";

export interface ExpectationsSectionProps {
  hideDesktopSlot?: boolean;
}

export function ExpectationsSection({ hideDesktopSlot = false }: ExpectationsSectionProps = {}) {
  const [openIndex, setOpenIndex] = React.useState<number>(-1);

  const expectations = [
    {
      title: "Custom WordPress & Elementor Development",
      badge: "Primary expertise",
      subtitle:
        "Building professional, responsive WordPress websites with customized layouts and functionality.",
      items: [
        "Custom WordPress Website Development",
        "Elementor Pro & Theme Builder",
        "Crocoblock, JetEngine & Dynamic Content",
        "Custom CSS, HTML & JavaScript",
      ],
    },
    {
      title: "WooCommerce & E-commerce Solutions",
      subtitle:
        "Developing and customizing online stores with user-friendly shopping experiences.",
      items: [
        "WooCommerce Store Development",
        "Product, Shop & Single Product Page Customization",
        "Cart & Checkout Optimization",
        "Dynamic Product Filtering and Store Functionality",
      ],
    },
    {
      title: "WordPress Security & Malware Removal",
      badge: "Specialized service",
      subtitle:
        "Investigating compromised WordPress websites and resolving security-related issues.",
      items: [
        "Manual Malware Investigation",
        "Malicious File & Backdoor Removal",
        "WordPress Database Inspection",
        "Website Recovery & Security Hardening",
      ],
    },
    {
      title: "Frontend Development & Technical Troubleshooting",
      subtitle:
        "Creating modern interfaces and solving complex website functionality problems.",
      items: [
        "HTML, CSS, JavaScript & TypeScript",
        "React & Next.js Development",
        "Tailwind CSS & Responsive UI",
        "WordPress Bug Fixing, Migration & Performance Optimization",
      ],
    },
  ];

  return (
    <section id="expectations" className="py-10 sm:py-14 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto border-t border-black/10 dark:border-white/10 lg:min-h-screen lg:flex lg:items-center overflow-x-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column Content & Accordions matching depalm 620px column */}
        <div className="lg:col-span-7 max-w-[620px] w-full">
          <span className="text-xs uppercase tracking-widest text-[#0284c7] dark:text-[#00f0ff] font-mono font-semibold block mb-2">
            Web Development &amp; Design
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-4">
            Beyond Just Building Websites — Here&apos;s What I Bring to the Table.
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-8">
            From custom WordPress development to complex technical troubleshooting, I bring practical skills and attention to detail to every project.
          </p>

          <div className="border-t border-black/10 dark:border-white/10 mb-6 divide-y divide-black/10 dark:divide-white/10">
            {expectations.map((item, idx) => (
              <AccordionItem
                key={idx}
                number={`0${idx + 1}.`}
                title={item.title}
                badge={item.badge}
                subtitle={item.subtitle}
                items={item.items}
                isOpen={openIndex === idx}
                onToggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              />
            ))}
          </div>

          <div className="pt-6 border-t border-black/10 dark:border-white/10 text-xs text-zinc-600 dark:text-zinc-400">
            <p className="font-semibold text-zinc-900 dark:text-white mb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00f0ff] inline-block" />
              Guaranteed delivery within 7-10 days
            </p>
            <p className="pl-4">
              No endless delays or vague timelines — just a disciplined, well-crafted development process from first sketch to live launch.
            </p>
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
