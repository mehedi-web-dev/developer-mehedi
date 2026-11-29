"use client";

import * as React from "react";
import { Star, ShieldCheck } from "lucide-react";
import { getApprovedReviews } from "@/services";
import type { ReviewItem } from "@/types";

export interface ReviewsSectionProps {
  initialReviews?: ReviewItem[] | null;
}

const defaultTestimonials: ReviewItem[] = [
  {
    _id: "def-1",
    clientName: "David R.",
    clientPosition: "Founder, SaaS Platform",
    review:
      "Mehedi delivered our Next.js web application ahead of schedule. The animations are buttery smooth and our conversion rate jumped by 40% in month one.",
    rating: 5,
    approved: true,
  },
  {
    _id: "def-2",
    clientName: "Sarah Jenkins",
    clientPosition: "Creative Director",
    review:
      "Flawless communication, quick updates on WhatsApp, and a custom WordPress theme that perfectly matches our Figma designs. A true professional.",
    rating: 5,
    approved: true,
  },
  {
    _id: "def-3",
    clientName: "Michael Van Dijk",
    clientPosition: "E-Commerce Owner",
    review:
      "Our WooCommerce store was sluggish and losing checkouts. Mehedi redesigned the checkout flow and optimized our speed to 98 on mobile. Outstanding result!",
    rating: 5,
    approved: true,
  },
  {
    _id: "def-4",
    clientName: "Lisa Thorne",
    clientPosition: "Marketing Agency Lead",
    review:
      "Completely transparent with pricing, zero hidden surprises, and incredible attention to detail. Mehedi is now our go-to developer for all client projects.",
    rating: 5,
    approved: true,
  },
];

export function ReviewsSection({ initialReviews }: ReviewsSectionProps = {}) {
  const [reviews, setReviews] = React.useState<ReviewItem[]>(initialReviews || []);

  React.useEffect(() => {
    if (!initialReviews || initialReviews.length === 0) {
      getApprovedReviews(10)
        .then((res) => {
          if (Array.isArray(res) && res.length > 0) {
            setReviews(res);
          }
        })
        .catch((err) => {
          console.error("[ReviewsSection] Failed to fetch reviews:", err);
        });
    }
  }, [initialReviews]);

  const displayReviews =
    reviews.length > 0
      ? reviews.filter((r) => r.approved !== false)
      : defaultTestimonials;

  return (
    <section id="reviews" className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs uppercase tracking-widest text-[#0284c7] dark:text-[#00f0ff] font-mono font-semibold block mb-2">
          Testimonials
        </span>
        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight mb-4">
          What My Clients Say
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Real feedback from entrepreneurs, agency founders, and business owners worldwide.
        </p>
      </div>

      {/* Highlights Banner Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <div className="p-8 rounded-3xl bg-white dark:bg-white text-black shadow-xl border border-black/10 dark:border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1 text-[#0c0d0e] mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current text-[#0284c7] dark:text-[#0c0d0e]" />
              ))}
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-black">
              Over 80+ 5-Star Reviews Worldwide
            </h3>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-black/60 mt-6">
            100% Satisfaction Rate
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-[#00f0ff] text-black shadow-xl flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center mb-3">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-black">
              200% Dedication to Every Project
            </h3>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-black/70 mt-6">
            100% Commitment &amp; Guarantee
          </p>
        </div>
      </div>

      {/* Testimonial Cards from Backend */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayReviews.map((rev, i) => (
          <div
            key={rev._id || i}
            className="p-6 rounded-2xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-1 text-[#0284c7] dark:text-[#00f0ff] mb-3">
                {[...Array(Math.max(1, Math.min(5, rev.rating || 5)))].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed italic mb-4">
                &ldquo;{rev.review}&rdquo;
              </p>
            </div>
            <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center gap-3">
              {rev.clientImage ? (
                <img
                  src={rev.clientImage}
                  alt={rev.clientName}
                  className="w-9 h-9 rounded-full object-cover border border-black/10 dark:border-white/10"
                />
              ) : null}
              <div>
                <p className="text-xs font-bold text-zinc-900 dark:text-white">{rev.clientName}</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{rev.clientPosition}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
