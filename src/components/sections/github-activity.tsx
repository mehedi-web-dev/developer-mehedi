"use client";

import * as React from "react";
import { GitHubContributions } from "@/components/ui/github-contributions";

export function GitHubActivitySection() {
  return (
    <section
      id="github-activity"
      className="py-10 sm:py-16 px-3 sm:px-6 lg:px-8 max-w-[1200px] mx-auto relative z-20 border-t border-black/10 dark:border-white/10"
    >
      <GitHubContributions />
    </section>
  );
}
