"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import type { MediaAsset } from "@/types/invitation";
import { getOptimizedImageUrl } from "@/lib/utils";

interface FullScreenImageModalProps {
  images: { url: string; caption?: string }[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function FullScreenImageModal({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: FullScreenImageModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && images.length > 1) {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
      if (e.key === "ArrowRight" && images.length > 1) {
        onChangeIndex((activeIndex + 1) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, images.length, onClose, onChangeIndex]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {activeIndex !== null && images[activeIndex] && (
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="no-print fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-black/80 p-4 backdrop-blur-2xl sm:p-6"
          onClick={onClose}
        >
          {/* Top Controls */}
          <div
            className="flex w-full max-w-6xl items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wider">
              {activeIndex + 1} / {images.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"
              >
                {zoomed ? (
                  <ZoomOut className="h-4 w-4" />
                ) : (
                  <ZoomIn className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Main Image Stage */}
          <div
            className="relative flex flex-1 w-full items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + images.length) % images.length)
                }
                aria-label="Previous photo"
                className="absolute left-2 z-10 rounded-full bg-white/15 p-3 text-white backdrop-blur transition hover:scale-110 hover:bg-white/25 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.img
              key={images[activeIndex].url}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: zoomed ? 1.5 : 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              src={getOptimizedImageUrl(images[activeIndex].url, 1400)}
              alt={images[activeIndex].caption || `Photo ${activeIndex + 1}`}
              onClick={() => setZoomed((z) => !z)}
              className={`max-h-[75vh] max-w-[88vw] rounded-2xl object-contain shadow-2xl transition-transform ${
                zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                aria-label="Next photo"
                className="absolute right-2 z-10 rounded-full bg-white/15 p-3 text-white backdrop-blur transition hover:scale-110 hover:bg-white/25 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom Caption & Thumbnail Strip */}
          <div
            className="flex flex-col items-center gap-2.5"
            onClick={(e) => e.stopPropagation()}
          >
            {images[activeIndex].caption && (
              <p className="text-xs font-medium text-white/85">
                {images[activeIndex].caption}
              </p>
            )}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={`${img.url}-${i}`}
                    type="button"
                    onClick={() => onChangeIndex(i)}
                    className={`h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      i === activeIndex
                        ? "border-amber-400 scale-105"
                        : "border-white/20 opacity-60 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getOptimizedImageUrl(img.url, 200)}
                      alt={`Thumb ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

interface GalleryLightboxProps {
  images: MediaAsset[];
  polaroid?: boolean;
}

export function GalleryLightbox({
  images,
  polaroid = false,
}: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!images || images.length === 0) return null;

  const visibleImages = images.slice(0, 6);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {visibleImages.map((img, idx) => {
          const tilt =
            polaroid && idx % 2 === 0
              ? "-rotate-2 hover:rotate-0"
              : polaroid
                ? "rotate-2 hover:rotate-0"
                : "";
          return (
            <motion.button
              key={img.publicId || idx}
              type="button"
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden ${
                polaroid
                  ? "rounded-xl bg-white p-2.5 pb-7 shadow-lg transition-shadow duration-300 hover:shadow-2xl"
                  : "rounded-2xl shadow-md hover:shadow-2xl"
              } ${tilt}`}
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(img.url, 800)}
                  alt={`Celebration memory ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <span className="no-print absolute bottom-3 right-3 rounded-full bg-black/60 p-1.5 text-white opacity-0 transition group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5" />
              </span>
            </motion.button>
          );
        })}
      </div>

      <FullScreenImageModal
        images={visibleImages.map((img, i) => ({
          url: img.url,
          caption: `Moment ${i + 1} of ${visibleImages.length}`,
        }))}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
