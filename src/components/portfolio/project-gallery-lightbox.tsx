"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ZoomIn,
  ZoomOut,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

interface GalleryContextType {
  openLightbox: (index: number) => void;
  allImages: string[];
  title: string;
}

const GalleryContext = React.createContext<GalleryContextType | null>(null);

export function useGallery() {
  const context = React.useContext(GalleryContext);
  if (!context) {
    throw new Error("useGallery must be used within a ProjectGalleryProvider");
  }
  return context;
}

export interface ProjectGalleryProviderProps {
  title: string;
  thumbnail: string;
  gallery?: string[];
  children: React.ReactNode;
}

export function ProjectGalleryProvider({
  title,
  thumbnail,
  gallery = [],
  children,
}: ProjectGalleryProviderProps) {
  // Consolidate all unique valid images
  const allImages = React.useMemo(() => {
    const list: string[] = [];
    if (thumbnail?.trim()) {
      list.push(thumbnail.trim());
    }
    if (Array.isArray(gallery)) {
      gallery.forEach((img) => {
        const trimmed = img?.trim();
        if (trimmed && !list.includes(trimmed)) {
          list.push(trimmed);
        }
      });
    }
    return list;
  }, [thumbnail, gallery]);

  const [isOpen, setIsOpen] = React.useState(false);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isZoomed, setIsZoomed] = React.useState(false);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsZoomed(false);
    setIsOpen(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
    setIsZoomed(false);
  };

  const handleNext = React.useCallback(() => {
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % allImages.length);
  }, [allImages.length]);

  const handlePrev = React.useCallback(() => {
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  }, [allImages.length]);

  // Keyboard navigation & body scroll lock
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "z" || e.key === "Z") {
        setIsZoomed((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, handleNext, handlePrev]);

  return (
    <GalleryContext.Provider value={{ openLightbox, allImages, title }}>
      {children}

      {/* ================= FULLSCREEN INTERACTIVE LIGHTBOX & ZOOM MODAL ================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-2xl select-none"
          >
            {/* Top Toolbar */}
            <header className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/10 z-20 bg-black/60">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-mono font-bold text-[#00f0ff] px-2.5 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 shrink-0">
                  {currentIndex + 1} / {allImages.length}
                </span>
                <h4 className="text-sm font-semibold text-white truncate">
                  {title}
                </h4>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5 shrink-0">
                {/* Zoom In/Out Button */}
                <button
                  type="button"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer"
                  title={isZoomed ? "Zoom Out (Z)" : "Zoom In (Z)"}
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="w-4 h-4 text-[#00f0ff]" />
                      <span className="hidden sm:inline">1x Reset</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-4 h-4 text-[#00f0ff]" />
                      <span className="hidden sm:inline">2x Zoom</span>
                    </>
                  )}
                </button>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  title="Close (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </header>

            {/* Main Stage Image Area */}
            <div className="relative flex-1 flex items-center justify-center overflow-auto p-4 sm:p-8">
              {/* Previous Image Button */}
              {allImages.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-4 z-20 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 hover:border-[#00f0ff] transition-all cursor-pointer shadow-2xl"
                  title="Previous Image (Left Arrow)"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* Zoomable Image Container */}
              <div
                onClick={() => setIsZoomed((prev) => !prev)}
                className={`relative max-w-full max-h-full flex items-center justify-center transition-all duration-300 ${
                  isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                }`}
              >
                <motion.img
                  key={allImages[currentIndex]}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{
                    opacity: 1,
                    scale: isZoomed ? 1.85 : 1,
                  }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  src={allImages[currentIndex]}
                  alt={`${title} screenshot ${currentIndex + 1}`}
                  className={`rounded-xl object-contain shadow-2xl transition-all duration-300 ${
                    isZoomed
                      ? "max-w-none max-h-none my-8"
                      : "max-h-[75vh] w-auto max-w-[90vw]"
                  }`}
                />
              </div>

              {/* Next Image Button */}
              {allImages.length > 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-4 z-20 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 hover:border-[#00f0ff] transition-all cursor-pointer shadow-2xl"
                  title="Next Image (Right Arrow)"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Bottom Thumbnail Strip (if multiple images) */}
            {allImages.length > 1 && (
              <footer className="px-4 py-3 bg-black/60 border-t border-white/10 flex items-center justify-center gap-3 overflow-x-auto z-20">
                {allImages.map((thumb, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsZoomed(false);
                    }}
                    className={`relative w-16 h-11 sm:w-20 sm:h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      currentIndex === idx
                        ? "border-[#00f0ff] scale-105 shadow-md shadow-[#00f0ff]/30"
                        : "border-white/20 opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={thumb}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </footer>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </GalleryContext.Provider>
  );
}

/**
 * Clickable Hero Image Banner with Zoom Hint
 */
export function ProjectHeroMedia({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const { openLightbox } = useGallery();

  return (
    <section className="mb-16">
      <div
        onClick={() => openLightbox(0)}
        className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-[28px] sm:rounded-[36px] overflow-hidden border border-black/10 dark:border-white/15 bg-zinc-950 shadow-2xl group cursor-zoom-in"
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />

        {/* Hover Overlay Hint */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white font-medium text-xs sm:text-sm tracking-wide shadow-2xl">
            <Maximize2 className="w-4 h-4 text-[#00f0ff]" />
            <span>Click to Zoom &amp; Inspect Preview</span>
          </span>
        </div>

        {/* Bottom Right Zoom Badge */}
        <div className="absolute bottom-4 right-4 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-white/90 text-xs font-mono">
            <ZoomIn className="w-3.5 h-3.5 text-[#00f0ff]" />
            <span>Zoom</span>
          </span>
        </div>
      </div>
    </section>
  );
}

/**
 * Clickable Gallery Grid Previews with Zoom Hint
 */
export function ProjectGalleryGrid({
  title,
}: {
  title: string;
}) {
  const { openLightbox, allImages } = useGallery();

  if (allImages.length <= 1) {
    return null;
  }

  return (
    <div className="pt-8 border-t border-black/10 dark:border-white/10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-900 dark:text-white">
            Interface Previews &amp; Gallery
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            Click any screenshot to zoom in and explore in full detail.
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400">
          {allImages.length} Screenshots
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {allImages.slice(1).map((img, i) => {
          const actualIndex = i + 1;
          return (
            <div
              key={actualIndex}
              onClick={() => openLightbox(actualIndex)}
              className="group relative rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-zinc-900 aspect-video cursor-zoom-in shadow-lg hover:border-[#00f0ff]/50 transition-all duration-300"
            >
              <img
                src={img}
                alt={`${title} preview screenshot ${actualIndex}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Hover Zoom Icon */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="p-3 rounded-full bg-black/80 backdrop-blur-md text-[#00f0ff] border border-white/20 shadow-xl">
                  <Maximize2 className="w-5 h-5" />
                </span>
              </div>
              {/* Badge */}
              <div className="absolute bottom-3 left-3 pointer-events-none">
                <span className="px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300">
                  View #{actualIndex}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
