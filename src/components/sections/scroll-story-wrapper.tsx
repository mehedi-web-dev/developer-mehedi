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
  const [targetX, setTargetX] = React.useState<number>(340);

  // Exact responsive calculation matching depalm.framer.ai
  React.useEffect(() => {
    const updateDimensions = () => {
      if (typeof window !== "undefined") {
        const w = window.innerWidth;
        if (w >= 1280) {
          // In max-w-[1200px] container, col-span-5 center is ~340px to the right of viewport center.
          // Cap at (w / 2) - 170 - 28 to guarantee card never clips screen edge.
          const maxAllowed = Math.max(0, w / 2 - 170 - 28);
          setTargetX(Math.min(340, maxAllowed));
        } else if (w >= 1024) {
          // Keep card centered within the right column on smaller desktop screens
          const colOffset = Math.round((w - 64) * 0.27);
          const maxAllowed = Math.max(0, w / 2 - 170 - 20);
          setTargetX(Math.min(colOffset, maxAllowed));
        } else {
          setTargetX(0);
        }
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 25,
    restDelta: 0.001,
  });

  // Framer depalm.framer.ai exact transform mappings:
  // 1. X Translation: 0 (Hero center) -> targetX (Service/Expectations right) -> targetX (About right)
  const x = useTransform(
    smoothProgress,
    [0, 0.18, 0.38, 0.68, 0.88, 1],
    [0, 0, targetX, targetX, targetX, targetX]
  );

  // 2. 3D Flip (rotateY):
  // Hero (0..0.18): 0deg (Front: portrait)
  // Transition (0.18..0.38): flips 0deg -> 180deg
  // Expectations (0.38..0.68): 180deg (Back: workspace photo flat & completely visible)
  // Transition (0.68..0.88): flips 180deg -> 340deg (-20deg Framer 3D tilt)
  // About (0.88..1.0): 340deg (Front: portrait with 3D tilt)
  const rotateY = useTransform(
    smoothProgress,
    [0, 0.18, 0.38, 0.68, 0.88, 1],
    [0, 0, 180, 180, 340, 340]
  );

  // 3. 2D Rotation (rotateZ):
  // Hero: 0deg -> Expectations: 10deg -> About: 5deg (Framer exact)
  const rotateZ = useTransform(
    smoothProgress,
    [0, 0.18, 0.38, 0.68, 0.88, 1],
    [0, 0, 10, 10, 5, 5]
  );

  // 4. Scale:
  // Hero: 1.0 -> Expectations: 0.9 -> About: 1.0 (Framer exact)
  const baseScale = useTransform(
    smoothProgress,
    [0, 0.18, 0.38, 0.68, 0.88, 1],
    [1, 1, 0.9, 0.9, 1, 1]
  );

  // 5. Card Exit Animation (Prevents overlapping GitHub Activity & lower sections):
  // Visible across Hero (0..0.18), Expectations (0.38..0.68), and About (0.88..0.91).
  // As the user leaves About (0.91..0.97), smoothly translate up and fade out so it never spills over.
  const cardOpacity = useTransform(
    smoothProgress,
    [0, 0.91, 0.97, 1],
    [1, 1, 0, 0]
  );
  const cardY = useTransform(
    smoothProgress,
    [0, 0.91, 0.97, 1],
    [0, 0, -80, -120]
  );
  const cardVisibility = useTransform(smoothProgress, (val) =>
    val >= 0.97 ? "hidden" : "visible"
  );

  // 6. Badge Opacity & Scale:
  // Visible in Hero, hidden during Back face in Service, returns in About
  const badgeOpacity = useTransform(
    smoothProgress,
    [0, 0.18, 0.28, 0.70, 0.85, 0.92, 0.97, 1],
    [1, 1, 0, 0, 1, 1, 0, 0]
  );
  const badgeScale = useTransform(
    smoothProgress,
    [0, 0.18, 0.28, 0.70, 0.85, 0.92, 0.97, 1],
    [1, 1, 0.2, 0.2, 1, 1, 0.5, 0]
  );

  // "Hi" / waving hand badge toggle animation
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
    <div ref={containerRef} className="relative w-full overflow-x-clip">
      {/* ================= FRAMER SIGNATURE STICKY 3D FLIPPING CARD ================= */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none z-30"
        style={{ perspective: "1200px" }}
      >
        <div className="sticky top-0 h-screen w-full flex items-center justify-center">
          <motion.div
            style={{
              x,
              y: cardY,
              opacity: cardOpacity,
              visibility: cardVisibility,
              rotateY,
              rotate: rotateZ,
              scale: baseScale,
              transformStyle: "preserve-3d",
            }}
            className="pointer-events-auto relative w-[340px] h-[476px] rounded-[20px] cursor-pointer shadow-2xl"
          >
            {/* FRONT FACE: Mehedi Hasan Portrait */}
            <div
              className="absolute inset-0 w-full h-full rounded-[20px] overflow-hidden border-2 border-white/10 bg-[#16171a] shadow-2xl"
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

              {/* Floating "Hi" / Waving Hand Badge (translateZ 30px) */}
              <motion.div
                style={{
                  opacity: badgeOpacity,
                  scale: badgeScale,
                  transform: "translateZ(30px)",
                }}
                className="absolute -bottom-3 -left-3 z-40 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#00f0ff] text-black shadow-2xl border-4 border-white dark:border-[#0c0d0e] flex items-center justify-center overflow-hidden select-none"
              >
                <AnimatePresence mode="wait">
                  {badgeState === "hi" ? (
                    <motion.div
                      key="badge-hi"
                      initial={{ y: 16, opacity: 0, scale: 0.8 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: -16, opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full flex items-center justify-center font-display font-black text-2xl sm:text-3xl text-black tracking-tight"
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
                      className="w-full h-full flex items-center justify-center text-3xl sm:text-4xl leading-none"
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
              </motion.div>
            </div>

            {/* BACK FACE: Developer Desk Workspace */}
            <div
              className="absolute inset-0 w-full h-full rounded-[20px] overflow-hidden border-2 border-white/10 bg-[#16171a] shadow-2xl"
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

      {/* 2. Expectations Section */}
      <ExpectationsSection hideDesktopSlot={false} />

      {/* 3. About Section */}
      <AboutSection siteSettings={siteSettings} hideDesktopSlot={false} />
    </div>
  );
}
