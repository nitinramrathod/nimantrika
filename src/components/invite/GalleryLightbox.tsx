"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { MediaAsset } from "@/types/invitation";
import { getOptimizedImageUrl } from "@/lib/utils";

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
            <button
              key={img.publicId || idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden ${
                polaroid
                  ? "rounded-xl bg-white p-2.5 pb-7 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                  : "rounded-2xl shadow-md"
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
            </button>
          );
        })}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>

          {visibleImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) =>
                    prev === null ? 0 : (prev - 1 + visibleImages.length) % visibleImages.length
                  );
                }}
                aria-label="Previous photo"
                className="absolute left-4 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % visibleImages.length
                  );
                }}
                aria-label="Next photo"
                className="absolute right-4 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getOptimizedImageUrl(visibleImages[activeIndex].url, 1400)}
            alt={`Gallery preview ${activeIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
