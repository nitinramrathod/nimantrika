"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface StageNavItem {
  id: string;
  label: string;
}

export const INVITE_STAGES: StageNavItem[] = [
  { id: "stage-occasion", label: "Occasion" },
  { id: "stage-couple", label: "Couple" },
  { id: "stage-images", label: "Featured" },
  { id: "stage-venue", label: "Venue & Map" },
  { id: "stage-contacts", label: "Contacts" },
  { id: "stage-wishes", label: "Best Wishes" },
  { id: "stage-gallery", label: "Gallery" },
];

interface ThreeDStageProps {
  id: string;
  children: ReactNode;
  className?: string;
}

/**
 * Wraps each invitation section in a 3D perspective stage that flies forward
 * from Z-depth right in front of the user as they scroll down.
 */
export function ThreeDStage({ id, children, className = "" }: ThreeDStageProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced || !wrapperRef.current || !cardRef.current) return;

      gsap.fromTo(
        cardRef.current,
        {
          z: -320,
          scale: 0.78,
          rotateX: 12,
          y: 60,
          opacity: 0,
        },
        {
          z: 0,
          scale: 1,
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 82%",
            end: "top 25%",
            scrub: 0.75,
          },
        }
      );
    },
    { scope: wrapperRef }
  );

  return (
    <section
      id={id}
      ref={wrapperRef}
      style={{ perspective: "1200px" }}
      className={`relative z-10 flex min-h-[78vh] items-center justify-center px-4 py-14 sm:px-6 ${className}`}
    >
      <div
        ref={cardRef}
        style={{ transformStyle: "preserve-3d" }}
        className="w-full max-w-4xl will-change-transform"
      >
        {children}
      </div>
    </section>
  );
}

export function ThreeDStageNav({
  accentClass = "bg-[#D4AF37]",
  isPreview = false,
}: {
  accentClass?: string;
  isPreview?: boolean;
}) {
  if (isPreview) return null;

  const scrollToStage = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <nav
      aria-label="3D Section Navigation"
      className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2.5 sm:flex"
    >
      {INVITE_STAGES.map((stage) => (
        <button
          key={stage.id}
          type="button"
          onClick={() => scrollToStage(stage.id)}
          title={stage.label}
          className="group flex items-center justify-end gap-2"
        >
          <span className="rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-white opacity-0 transition group-hover:opacity-100">
            {stage.label}
          </span>
          <span
            className={`h-2.5 w-2.5 rounded-full opacity-55 transition-all group-hover:scale-125 group-hover:opacity-100 ${accentClass}`}
          />
        </button>
      ))}
    </nav>
  );
}
