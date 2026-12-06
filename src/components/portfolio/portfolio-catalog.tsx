"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, Sparkles } from "lucide-react";
import { FALLBACK_PROJECTS } from "@/services";
import type { ProjectItem } from "@/types";

export interface PortfolioCatalogProps {
  initialProjects?: ProjectItem[] | null;
}

export function PortfolioCatalog({ initialProjects }: PortfolioCatalogProps) {
  const projectsList = React.useMemo(() => {
    return initialProjects && initialProjects.length > 0
      ? initialProjects
      : FALLBACK_PROJECTS;
  }, [initialProjects]);

  const categories = React.useMemo(() => {
    const unique = Array.from(
      new Set(
        projectsList
          .map((p) => p.category?.trim())
          .filter((c): c is string => Boolean(c))
      )
    );
    return ["All", ...unique];
  }, [projectsList]);

  const [activeCategory, setActiveCategory] = React.useState<string>("All");

  const filteredProjects = React.useMemo(() => {
    if (activeCategory === "All") return projectsList;
    return projectsList.filter(
      (p) => (p.category?.trim() || "") === activeCategory
    );
  }, [projectsList, activeCategory]);

  return (
    <main className="min-h-screen pt-28 sm:pt-32 pb-20 px-4 sm:px-6 max-w-6xl mx-auto selection:bg-[#00f0ff] selection:text-black">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00f0ff]/15 dark:bg-[#00f0ff]/10 border border-[#00f0ff]/40 dark:border-[#00f0ff]/30 text-xs font-mono font-semibold text-[#0284c7] dark:text-[#00f0ff] mb-5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Showcase</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-5">
          Portfolio &amp; Client Projects
        </h1>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
          Explore real-world case studies spanning custom WordPress implementations,
          bespoke Elementor Pro themes, WooCommerce online stores, and
          high-performance frontend web applications.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-semibold font-mono transition-all border ${
                isActive
                  ? "bg-[#00f0ff] text-black border-[#00f0ff] shadow-lg shadow-[#00f0ff]/20"
                  : "bg-white/70 dark:bg-[#141517]/80 text-zinc-700 dark:text-zinc-300 border-black/10 dark:border-white/10 hover:border-[#00f0ff]/60 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 rounded-3xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-[#141517]/60">
          <Layers className="w-10 h-10 mx-auto mb-3 text-zinc-400" />
          <p className="text-zinc-700 dark:text-zinc-300 font-semibold mb-1">
            No projects found in this category
          </p>
          <p className="text-zinc-500 text-xs mb-5">
            Try selecting a different filter to view available projects.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className="px-5 py-2 rounded-full bg-[#00f0ff] text-black text-xs font-semibold"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => {
            const technologies = Array.isArray(project.technologies)
              ? project.technologies
              : [];

            return (
              <motion.article
                key={project._id || project.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3) }}
                className="group flex flex-col bg-white dark:bg-[#141517] rounded-[24px] border border-black/10 dark:border-white/10 overflow-hidden shadow-lg hover:border-[#00f0ff]/60 transition-all duration-300"
              >
                {/* Thumbnail */}
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-zinc-900"
                >
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-[#00f0ff] font-mono">
                      {project.category || "Web Development"}
                    </span>
                  </div>
                </Link>

                {/* Card Body */}
                <div className="flex flex-col flex-1 justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <Link href={`/portfolio/${project.slug}`}>
                        <h2 className="text-xl font-display font-extrabold text-zinc-900 dark:text-white group-hover:text-[#0284c7] dark:group-hover:text-[#00f0ff] transition-colors leading-snug">
                          {project.title}
                        </h2>
                      </Link>
                      <Link
                        href={`/portfolio/${project.slug}`}
                        aria-label={`View ${project.title} case study`}
                        className="shrink-0 w-8 h-8 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-zinc-600 dark:text-zinc-400 group-hover:text-black group-hover:bg-[#00f0ff] group-hover:border-[#00f0ff] transition-all"
                      >
                        <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                      </Link>
                    </div>

                    <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-5">
                      {project.shortDescription || project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/10 dark:border-white/10 space-y-4">
                    {/* Tech stack pills */}
                    {technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/[0.04] border border-black/5 dark:border-white/5 text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {technologies.length > 4 && (
                          <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/[0.04] text-[10px] font-mono text-zinc-500">
                            +{technologies.length - 4}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Action footer */}
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="text-xs font-mono font-semibold text-[#0284c7] dark:text-[#00f0ff] hover:underline"
                      >
                        View Case Study &rarr;
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Bottom CTA */}
      <section className="mt-20 p-8 sm:p-12 rounded-[28px] border border-black/10 dark:border-white/10 bg-white/70 dark:bg-[#141517]/80 backdrop-blur-md text-center">
        <span className="text-xs uppercase tracking-widest text-[#0284c7] dark:text-[#00f0ff] font-mono font-semibold block mb-2">
          Have a Project in Mind?
        </span>
        <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-zinc-900 dark:text-white mb-4">
          Let&apos;s Build Something Great Together
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mb-7">
          Need a custom WordPress website, Elementor Pro build, or modern React &amp; Next.js web app? Let&apos;s discuss your goals.
        </p>
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#00f0ff] hover:bg-[#38bdf8] text-black font-semibold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#00f0ff]/20"
        >
          <span>Start a Project</span>
          <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
        </Link>
      </section>
    </main>
  );
}
