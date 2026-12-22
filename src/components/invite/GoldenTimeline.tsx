"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Clock, MapPin } from "lucide-react";
import type { SubEventItem } from "@/types/invitation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface GoldenTimelineProps {
  events: SubEventItem[];
  accentTextClass?: string;
  lineColorClass?: string;
  cardClass?: string;
  nodeClass?: string;
  iconClass?: string;
}

/**
 * Vertical wedding timeline with scroll-drawn center line (top to bottom)
 * and alternating left/right ceremony cards.
 */
export function GoldenTimeline({
  events,
  accentTextClass = "text-[#8B1E24] dark:text-[#F1D382]",
  lineColorClass = "bg-gradient-to-b from-[#D4AF37] via-[#F1D382] to-[#C69214]",
  cardClass = "border border-[#D4AF37]/30 bg-white/80 dark:bg-black/30",
  nodeClass = "border-white bg-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.8)]",
  iconClass = "text-[#D4AF37]",
}: GoldenTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced || !timelineRef.current || !lineRef.current) return;

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".gt-item").forEach((el, idx) => {
        gsap.from(el, {
          x: idx % 2 === 0 ? -36 : 36,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: timelineRef }
  );

  if (!events || events.length === 0) return null;

  return (
    <div ref={timelineRef} className="relative mx-auto max-w-3xl py-4">
      {/* Center Vertical Scroll-Drawn Line */}
      <div
        ref={lineRef}
        style={{ transformOrigin: "top center" }}
        className={`absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 ${lineColorClass}`}
      />

      <div className="space-y-8">
        {events.map((ev, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <div
              key={`${ev.title}-${idx}`}
              className={`gt-item relative flex items-center ${
                isLeft ? "justify-start" : "justify-end"
              }`}
            >
              {/* Center Glowing Node */}
              <span
                className={`absolute left-1/2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 ${nodeClass}`}
              />

              <div
                className={`w-[45%] rounded-2xl p-4 shadow-md backdrop-blur-sm sm:p-5 ${cardClass} ${
                  isLeft ? "text-right" : "text-left"
                }`}
              >
                <p className={`font-royal text-xs font-bold ${accentTextClass}`}>
                  {ev.time} • {ev.date}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold leading-snug sm:text-xl">
                  {ev.title}
                </h3>
                <p
                  className={`mt-1.5 flex items-center gap-1 text-xs opacity-75 ${
                    isLeft ? "justify-end" : "justify-start"
                  }`}
                >
                  <MapPin className={`h-3 w-3 shrink-0 ${iconClass}`} />
                  <span>{ev.venue}</span>
                </p>
                {ev.dressCode && (
                  <p className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider opacity-70">
                    <Clock className="h-3 w-3" />
                    {ev.dressCode}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
