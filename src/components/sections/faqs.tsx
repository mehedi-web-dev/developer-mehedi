"use client";

import * as React from "react";
import { AccordionItem } from "@/components/ui/accordion-item";
import { getActiveFAQs } from "@/services";
import type { FAQItem } from "@/types";

export interface FAQSectionProps {
  initialFaqs?: FAQItem[] | null;
}

const defaultFaqs = [
  {
    q: "What types of websites do you develop?",
    a: "I develop business websites, landing pages, portfolios, blogs, and WooCommerce online stores using WordPress and modern web technologies.",
  },
  {
    q: "Can you redesign my existing WordPress website?",
    a: "Yes. I can redesign your existing website with a modern layout, improved user experience, responsive design, and better content presentation.",
  },
  {
    q: "Do you provide WordPress malware removal services?",
    a: "Yes. I manually investigate WordPress files and databases to identify malicious code and backdoors, remove infections, and improve website security.",
  },
  {
    q: "Will my website be responsive on mobile devices?",
    a: "Yes. I build responsive layouts that adapt to desktops, tablets, and mobile devices.",
  },
  {
    q: "Do you provide support after project delivery?",
    a: "Yes. I provide post-delivery assistance according to the agreed project scope and can help resolve issues related to the completed work.",
  },
];

export function FAQSection({ initialFaqs }: FAQSectionProps = {}) {
  const [faqs, setFaqs] = React.useState<FAQItem[]>(initialFaqs || []);
  const [openIndex, setOpenIndex] = React.useState<number>(-1);

  React.useEffect(() => {
    if (!initialFaqs || initialFaqs.length === 0) {
      getActiveFAQs()
        .then((res) => {
          if (Array.isArray(res) && res.length > 0) {
            setFaqs(res);
          }
        })
        .catch((err) => {
          console.error("[FAQSection] Failed to fetch FAQs:", err);
        });
    }
  }, [initialFaqs]);

  const displayFaqs =
    faqs.length > 0
      ? faqs
          .filter((f) => f.active !== false)
          .map((f) => ({
            q: f.question,
            a: f.answer,
          }))
      : defaultFaqs;

  return (
    <section id="faqs" className="py-14 sm:py-20 px-4 sm:px-6 max-w-4xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-[#0284c7] dark:text-[#00f0ff] font-mono font-semibold block mb-2">
          Questions &amp; Answers
        </span>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="border-t border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10">
        {displayFaqs.map((faq, idx) => (
          <AccordionItem
            key={idx}
            number={`0${idx + 1}.`}
            title={faq.q}
            subtitle={faq.a}
            isOpen={openIndex === idx}
            onToggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
          />
        ))}
      </div>
    </section>
  );
}
