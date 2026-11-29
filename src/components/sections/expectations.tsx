"use client";

import * as React from "react";
import { AccordionItem } from "@/components/ui/accordion-item";

export interface ExpectationsSectionProps {
  slotRef?: React.Ref<HTMLDivElement>;
}

export function ExpectationsSection({ slotRef }: ExpectationsSectionProps = {}) {
  const [openIndex, setOpenIndex] = React.useState<number>(-1);

  const expectations = [
    {
      title: "Professional Web Development & Design",
      subtitle:
        "Bespoke websites and e-commerce stores engineered to perform, convert, and impress across all desktop, tablet, and mobile displays.",
      items: [
        "Unique, purposeful UI/UX designed for your brand",
        "Conversion-focused architecture and clear call-to-actions",
        "Lightning-fast load times and SEO-friendly code structure",
      ],
    },
    {
      title: "Transparent Pricing & Fixed Estimates",
      subtitle:
        "No unexpected invoices or hidden surprise fees. We agree on a comprehensive, fixed project scope and price before any work begins.",
      items: [
        "All-inclusive fixed project fee",
        "Itemized milestones and clear deliverables",
        "No recurring hidden platform lock-in fees",
      ],
    },
    {
      title: "Fast Turnaround Delivery Guarantee",
      subtitle:
        "Your new website or online store is guaranteed to go live within 7 to 10 business days once content and feedback are provided.",
      items: [
        "Live deployment within 7-10 working days",
        "Streamlined agile workflow with active updates",
        "Immediate online presence ready for customers",
      ],
    },
    {
      title: "Ongoing Support & Proactive Maintenance",
      subtitle:
        "Even after launch, I keep your web assets running in peak condition with continuous monitoring, backups, and security updates.",
      items: [
        "WordPress core, theme, and plugin security updates",
        "Daily automated off-site cloud backups and uptime checks",
        "Speed monitoring and database optimization",
        "Priority technical assistance for content and layout changes",
      ],
    },
  ];

  return (
    <section id="expectations" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column Content & Accordions */}
        <div className="lg:col-span-7">
          <span className="text-xs uppercase tracking-widest text-[#0284c7] dark:text-[#00f0ff] font-mono font-semibold block mb-2">
            Web Development &amp; Design
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-4">
            What can you expect from me?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-8">
            My approach combines strategic insight with modern visual design to create web solutions that deliver measurable business growth.
          </p>

          <div className="border-t border-black/10 dark:border-white/10 mb-6 divide-y divide-black/10 dark:divide-white/10">
            {expectations.map((item, idx) => (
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

        {/* Right Column: Slot reserved on Desktop for the 3D Sticky Flipping Card */}
        <div className="lg:col-span-5 flex justify-center items-center">
          {/* Desktop: Slot placeholder measured for pixel-perfect 3D card landing */}
          <div
            ref={slotRef}
            className="hidden lg:block w-[300px] sm:w-[320px] xl:w-[340px] h-[400px] sm:h-[440px] xl:h-[476px] rounded-[28px]"
          />

          {/* Mobile: In-flow Workspace Image Card */}
          <div className="lg:hidden relative w-full max-w-[320px] sm:max-w-[340px] h-[380px] sm:h-[420px] rounded-[28px] overflow-hidden border-2 border-black/10 dark:border-white/10 shadow-2xl bg-[#16171a]">
            <img
              src="/developer-desk.jpg"
              alt="Mehedi Hasan - Developer Workspace"
              className="w-full h-full object-cover object-[70%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 text-xs">
              <span className="text-[#00f0ff] font-bold block font-mono text-[11px] uppercase tracking-wider">
                Engineering Workspace
              </span>
              <span className="text-zinc-300 text-[11px]">
                High-Performance Web &amp; WordPress Architecture
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
