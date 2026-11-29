"use client";

import * as React from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { HeroSection } from "./hero";
import { ExpectationsSection } from "./expectations";
import { AboutSection } from "./about";
import type { SiteSettings } from "@/types";

export interface ScrollStoryWrapperProps {
  siteSettings?: SiteSettings | null;
}

export function ScrollStoryWrapper({ siteSettings }: ScrollStoryWrapperProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const slotRef = React.useRef<HTMLDivElement>(null);

  // Dynamically calculated horizontal offset to land pixel-perfectly in the right column slot
  const [targetX, setTargetX] = React.useState<number>(315);

  React.useEffect(() => {
    const calculateOffset = () => {
      if (slotRef.current) {
        const slotRect = slotRef.current.getBoundingClientRect();
        const slotCenter = slotRect.left + slotRect.width / 2;
        const windowCenter = window.innerWidth / 2;
        const offset = slotCenter - windowCenter;
        if (offset > 0) {
          setTargetX(Math.round(offset));
          return;
        }
      }

      // Mathematical fallback for max-w-6xl container:
      // Content width = min(innerWidth - 48, 1104). Grid has 12 cols, 40px gap.
      // Right col (5 cols) center distance from container center = 7/24 * (width + 40).
      if (typeof window !== "undefined") {
        const screenW = window.innerWidth;
        const containerW = Math.min(screenW - 48, 1104);
        const fallback = Math.round((7 / 24) * (containerW + 40));
        setTargetX(fallback);
      }
    };

    calculateOffset();
    window.addEventListener("resize", calculateOffset);
    return () => window.removeEventListener("resize", calculateOffset);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // X translation: center in Hero (0px), moves to right column slot (targetX) as Expectations enters
  const x = useTransform(smoothProgress, [0, 0.08, 0.18, 1], [0, 0, targetX, targetX]);

  // 3D Flip:
  // 0 -> 0.08: 0deg (flat Front face: Mehedi portrait at Hero center)
  // 0.08 -> 0.18: flips 0 -> 180deg
  // 0.18 -> 0.52: SOLID 180deg (flat Back face: Workspace photo throughout Expectations!)
  // 0.52 -> 0.65: flips 180 -> 360deg
  // 0.65 -> 1.0: SOLID 360deg (flat Front face: Mehedi portrait throughout About Me!)
  const rotateY = useTransform(
    smoothProgress,
    [0, 0.08, 0.18, 0.52, 0.65, 1],
    [0, 0, 180, 180, 360, 360]
  );

  // Dynamic subtle 3D tilt during transitions
  const rotateZ = useTransform(
    smoothProgress,
    [0, 0.08, 0.14, 0.18, 0.52, 0.58, 0.65, 1],
    [0, 0, 6, 0, 0, -5, 0, 0]
  );

  // Scale: gentle depth tuck during flips
  const scale = useTransform(
    smoothProgress,
    [0, 0.08, 0.14, 0.18, 0.52, 0.58, 0.65, 1],
    [1, 1, 0.94, 1, 1, 0.94, 1, 1]
  );

  // "Hi" / waving hand badge toggle animation state
  const [badgeState, setBadgeState] = React.useState<"hi" | "wave">("wave");

  React.useEffect(() => {
    const interval = setInterval(() => {
      setBadgeState((prev) => (prev === "hi" ? "wave" : "hi"));
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const portraitImage =
    siteSettings?.personalInfo?.profileImage?.trim() || "/mehedi-avatar.png";

  const workspaceImage = "/developer-desk.jpg";

  return (
    <div ref={containerRef} className="relative w-full">
      {/* ================= DESKTOP STICKY 3D FLIPPING CARD ================= */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none z-30"
        style={{ perspective: "2200px" }}
      >
        <div className="sticky top-28 xl:top-32 flex justify-center w-full">
          <motion.div
            style={{
              x,
              rotateY,
              rotateZ,
              scale,
              transformStyle: "preserve-3d",
            }}
            className="pointer-events-auto relative w-[300px] sm:w-[320px] xl:w-[340px] h-[400px] sm:h-[440px] xl:h-[476px] rounded-[28px] cursor-pointer shadow-2xl"
          >
            {/* FRONT FACE: Mehedi Hasan Portrait */}
            <div
              className="absolute inset-0 w-full h-full rounded-[28px] overflow-hidden border-2 border-white/10 bg-[#16171a] shadow-2xl"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              <img
                src={portraitImage}
                alt="Mehedi Hasan"
                className="w-full h-full object-cover object-top"
              />

              {/* Floating 3D "Hi" / Waving Badge */}
              <div
                className="absolute -bottom-2 -left-2 z-40 w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#00f0ff] text-black shadow-2xl border-4 border-white dark:border-[#0c0d0e] flex items-center justify-center overflow-hidden select-none"
                style={{
                  transform: "translateZ(45px)",
                }}
              >
                <AnimatePresence mode="wait">
                  {badgeState === "hi" ? (
                    <motion.div
                      key="badge-hi"
                      initial={{ y: 16, opacity: 0, scale: 0.8 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: -16, opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full flex items-center justify-center font-display font-black text-xl sm:text-2xl text-black tracking-tight"
                    >
                      Hi
                    </motion.div>
                  ) : (
                    <motion.div
                      key="badge-wave"
                      initial={{ y: 16, opacity: 0, scale: 0.8 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: -16, opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full flex items-center justify-center text-2xl sm:text-3xl leading-none"
                    >
                      <motion.span
                        animate={{ rotate: [0, 16, -10, 16, 0] }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="inline-block origin-bottom-right"
                      >
                        👋
                      </motion.span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* BACK FACE: Developer Desk Workspace */}
            <div
              className="absolute inset-0 w-full h-full rounded-[28px] overflow-hidden border-2 border-white/10 bg-[#16171a] shadow-2xl"
              style={{
                transform: "rotateY(180deg)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              <img
                src={workspaceImage}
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
          </motion.div>
        </div>
      </div>

      {/* ================= SECTIONS IN SCROLL FLOW ================= */}
      {/* 1. Hero Section */}
      <HeroSection siteSettings={siteSettings} hideDesktopCard={true} />

      {/* 2. Expectations Section (measures right column slotRef) */}
      <ExpectationsSection slotRef={slotRef} />

      {/* 3. About Section */}
      <AboutSection siteSettings={siteSettings} />
    </div>
  );
}
