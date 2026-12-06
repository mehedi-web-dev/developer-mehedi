"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FALLBACK_PROJECTS } from "@/services";
import type { ProjectItem } from "@/types";

export interface ProjectsPreviewSectionProps {
  initialProjects?: ProjectItem[] | null;
}

interface ProjectCardData {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  image: string;
  slug: string;
  technologies: string[];
  liveUrl?: string;
}

/**
 * Single Stacking Card with Scroll-linked Scaling
 */
function StackingProjectCard({
  project,
  index,
  total,
}: {
  project: ProjectCardData;
  index: number;
  total: number;
}) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  // Calculate top sticky offset so all cards stack cleanly with staggered header exposure
  const topOffset = 100 + index * 16;

  return (
    <div
      ref={cardRef}
      className="sticky w-full mb-12 sm:mb-16 last:mb-0"
      style={{
        top: `${topOffset}px`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        className="group relative w-full bg-white dark:bg-[#141517] rounded-[28px] sm:rounded-[36px] border border-black/10 dark:border-white/10 overflow-hidden shadow-2xl hover:border-[#00f0ff]/60 transition-all duration-300"
      >
        <Link href={`/portfolio/${project.slug}`} className="block">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch overflow-hidden">
            {/* Project Media (Left 50%) */}
            <div className="relative w-full h-[260px] sm:h-[340px] lg:h-full min-h-[260px] lg:min-h-[420px] overflow-hidden bg-zinc-900 min-w-0">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-5 left-5 z-10">
                <span className="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-xs font-semibold text-[#00f0ff] font-mono">
                  {project.badge}
                </span>
              </div>
            </div>

            {/* Project Details (Right 50%) */}
            <div className="relative z-10 min-w-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-gradient-to-br from-zinc-50 to-white dark:from-[#141517] dark:to-[#111214]">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                    Project 0{index + 1} of 0{total}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-zinc-600 dark:text-zinc-400 group-hover:!text-black dark:group-hover:!text-black group-hover:bg-[#00f0ff] group-hover:border-[#00f0ff] transition-all">
                    <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-zinc-900 dark:text-white mb-4 group-hover:text-[#0284c7] dark:group-hover:text-[#00f0ff] transition-colors leading-tight">
                  {project.title}
                </h3>

                <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                  {project.subtitle}
                </p>
              </div>

              {/* Technologies Pills & Case Study Link */}
              <div className="pt-6 border-t border-black/10 dark:border-white/10 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/[0.04] border border-black/5 dark:border-white/5 text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="px-2 py-1 rounded-lg bg-black/5 dark:bg-white/[0.04] text-[10px] font-mono text-zinc-500">
                      +{project.technologies.length - 6} more
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-end pt-2">
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">
                    Explore Case Study &rarr;
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

export function ProjectsPreviewSection({ initialProjects }: ProjectsPreviewSectionProps = {}) {
  const projectsList =
    initialProjects !== undefined && initialProjects !== null
      ? initialProjects.filter((p) => p.featured)
      : FALLBACK_PROJECTS.filter((p) => p.featured);

  const displayProjects: ProjectCardData[] = projectsList.map((p) => ({
    id: p._id,
    title: p.title,
    badge: p.category || "Full-Stack Web Development",
    subtitle: p.shortDescription || p.description || "",
    image: p.thumbnail,
    slug: p.slug,
    technologies: Array.isArray(p.technologies) ? p.technologies : [],
    liveUrl: p.liveUrl,
  }));

  return (
    <section id="portfolio-preview" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t border-black/10 dark:border-white/10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-[#0284c7] dark:text-[#00f0ff] font-mono font-semibold block mb-2">
            Selected Works
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight mb-4">
            Featured Projects
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
            These selected projects reflect my passion for combining strategy and creativity — delivering production-grade web applications, custom WordPress implementations, and e-commerce platforms.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
          <Link
            href="/portfolio"
            className="px-6 py-3 rounded-full border border-black/15 dark:border-white/15 bg-white/60 dark:bg-white/5 hover:border-[#00f0ff] text-zinc-900 dark:text-white font-semibold text-xs uppercase tracking-wider transition-all whitespace-nowrap"
          >
            View All Projects
          </Link>
          <Link
            href="/#contact"
            onClick={(e) => {
              if (typeof window !== "undefined" && window.location.pathname === "/") {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                window.history.replaceState(null, "", "/#contact");
              }
            }}
            className="px-7 py-3 rounded-full bg-[#00f0ff] hover:bg-[#38bdf8] text-black font-semibold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#00f0ff]/20 whitespace-nowrap"
          >
            Start a Project
          </Link>
        </div>
      </div>

      {/* Sticky Stacking Cards Container */}
      {displayProjects.length === 0 ? (
        <div className="text-center py-16 rounded-3xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-[#141517]/60">
          <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
            No featured projects are currently highlighted.
          </p>
          <Link
            href="/portfolio"
            className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#00f0ff] text-black text-xs font-semibold uppercase tracking-wider"
          >
            Browse All Projects
          </Link>
        </div>
      ) : (
        <div className="relative w-full">
          {displayProjects.map((project, idx) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={displayProjects.length}
            />
          ))}
        </div>
      )}
    </section>
  );
}

