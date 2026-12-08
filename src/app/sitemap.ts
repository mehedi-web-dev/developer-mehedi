import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";
import { getProjects, FALLBACK_PROJECTS } from "@/services/projects.service";

export const dynamic = "force-dynamic";

/**
 * Dynamic Next.js App Router sitemap generation.
 * Generates canonical XML sitemap for all public, indexable pages and live projects.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/portfolio`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  let projects = FALLBACK_PROJECTS;
  try {
    const res = await getProjects({ limit: 100 });
    if (Array.isArray(res.projects) && res.projects.length > 0) {
      projects = res.projects;
    }
  } catch {
    // Fallback to FALLBACK_PROJECTS
  }

  const seenSlugs = new Set<string>();
  const projectRoutes: MetadataRoute.Sitemap = projects
    .filter((project) => {
      if (!project.slug || seenSlugs.has(project.slug)) return false;
      seenSlugs.add(project.slug);
      return true;
    })
    .map((project) => ({
      url: `${siteUrl}/portfolio/${encodeURIComponent(project.slug)}`,
      lastModified: project.updatedAt ? new Date(project.updatedAt) : now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  return [...staticRoutes, ...projectRoutes];
}
