import type { Metadata } from "next";
import { getProjects } from "@/services";
import { PortfolioCatalog } from "@/components/portfolio/portfolio-catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio & Projects",
  description:
    "Explore web development case studies by Mehedi Hasan, including custom WordPress websites, Elementor Pro builds, WooCommerce stores, and React/Next.js applications.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Portfolio & Projects | Mehedi Hasan",
    description:
      "Explore web development case studies by Mehedi Hasan, including custom WordPress websites, Elementor Pro builds, WooCommerce stores, and React/Next.js applications.",
    url: "/portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio & Projects | Mehedi Hasan",
    description:
      "Explore web development case studies by Mehedi Hasan, including custom WordPress websites, Elementor Pro builds, WooCommerce stores, and React/Next.js applications.",
  },
};

export default async function PortfolioPage() {
  const { projects } = await getProjects({ limit: 100 });

  return <PortfolioCatalog initialProjects={projects} />;
}
