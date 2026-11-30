import type { Metadata } from "next";
import {
  ScrollStoryWrapper,
  GitHubActivitySection,
  ProjectsPreviewSection,
  FAQSection,
  ContactSection,
} from "@/components/sections";
import { TechStackMarqueeSection } from "@/components/sections/tech-stack-marquee";
import { ExperienceEducationSection } from "@/components/sections/experience-education";
import {
  getSiteSettings,
  getProjects,
  getServices,
  getApprovedReviews,
  getActiveFAQs,
} from "@/services";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mehedi Hasan | Digital Developer & WordPress Specialist",
  description:
    "Explore high-performance WordPress, Elementor Pro, React, and Next.js web applications by Mehedi Hasan. Guaranteed fast delivery, clean architecture, and conversion-focused design.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mehedi Hasan | Digital Developer & WordPress Specialist",
    description:
      "Explore high-performance WordPress, Elementor Pro, React, and Next.js web applications by Mehedi Hasan.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mehedi Hasan | Digital Developer & WordPress Specialist",
    description:
      "Explore high-performance WordPress, Elementor Pro, React, and Next.js web applications by Mehedi Hasan.",
  },
};

export default async function Home() {
  const [siteSettings, initialProjects, initialServicesData, initialReviews, initialFaqs] =
    await Promise.all([
      getSiteSettings().catch(() => null),
      getProjects({ limit: 100 })
        .then((r) => r.projects)
        .catch(() => null),
      getServices({ limit: 100 }).catch(() => null),
      getApprovedReviews(10).catch(() => null),
      getActiveFAQs().catch(() => null),
    ]);

  return (
    <div className="flex flex-col bg-transparent text-[var(--foreground)] selection:bg-[#00f0ff] selection:text-black overflow-x-hidden w-full max-w-full">
      {/* Unified 3D Scroll Story: Hero + Services/Expectations + About with Sticky 3D Flipping Card */}
      <ScrollStoryWrapper siteSettings={siteSettings} />

      {/* GitHub Contributions Activity Heatmap */}
      <GitHubActivitySection />

      {/* Modern Infinite Tech Stack & Tools Marquee */}
      <TechStackMarqueeSection />

      {/* Academic Qualifications & Professional Experience Track Record */}
      <ExperienceEducationSection />

      {/* Featured Projects Section */}
      <ProjectsPreviewSection initialProjects={initialProjects} />

      {/* Frequently Asked Questions */}
      <FAQSection initialFaqs={initialFaqs} />

      {/* Contact Form & WhatsApp */}
      <ContactSection />
    </div>
  );
}
