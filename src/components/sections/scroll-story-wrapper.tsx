"use client";

import * as React from "react";
import { HeroSection } from "./hero";
import { ExpectationsSection } from "./expectations";
import { AboutSection } from "./about";
import type { SiteSettings } from "@/types";

export interface ScrollStoryWrapperProps {
  siteSettings?: SiteSettings | null;
}

export function ScrollStoryWrapper({ siteSettings }: ScrollStoryWrapperProps) {
  return (
    <div className="w-full">
      {/* 1. Hero Section with centered profile card */}
      <HeroSection siteSettings={siteSettings} hideDesktopCard={false} />

      {/* 2. Expectations Section with in-flow workspace image within section border */}
      <ExpectationsSection />

      {/* 3. About Section with in-flow portrait image within section border */}
      <AboutSection siteSettings={siteSettings} />
    </div>
  );
}
