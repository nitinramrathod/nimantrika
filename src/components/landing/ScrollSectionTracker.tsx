"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MandalaSvg } from "@/components/shared/MandalaSvg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SECTIONS = [
  { id: "hero", num: "01", label: "Studio" },
  { id: "templates", num: "02", label: "Templates" },
  { id: "template-heroes", num: "03", label: "Heroes" },
  { id: "how-it-works", num: "04", label: "Process" },
  { id: "features", num: "05", label: "Features" },
];

export function ScrollSectionTracker() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const orbRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];
    SECTIONS.forEach((sec, idx) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        })
      );
    });
    return () => triggers.forEach((t) => t.kill());
  }, []);

  useGSAP(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !orbRef.current || !ringRef.current) return;

    // Continuous scrubbed left-to-right-to-left path across sections
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          const vel = Math.max(-1600, Math.min(1600, self.getVelocity()));
          const boost = 1 + Math.min(0.22, Math.abs(vel) / 4500);
          gsap.to(orbRef.current, {
            scale: boost,
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
          });
        },
      },
    });

    tl.fromTo(
      orbRef.current,
      { x: "2.2vw", y: "22vh" },
      { x: "91vw", y: "34vh", ease: "sine.inOut", duration: 1 }
    )
      .to(orbRef.current, {
        x: "2.2vw",
        y: "48vh",
        ease: "sine.inOut",
        duration: 1,
      })
      .to(orbRef.current, {
        x: "91vw",
        y: "62vh",
        ease: "sine.inOut",
        duration: 1,
      })
      .to(orbRef.current, {
        x: "2.2vw",
        y: "76vh",
        ease: "sine.inOut",
        duration: 1,
      });

    gsap.to(ringRef.current, {
      rotation: 1080,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
      },
    });
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Traveling Round Mandala Orb (sweeps left-to-right per section with scroll velocity) */}
      <div
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-30 hidden h-14 w-14 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-gradient-to-br from-[#8B1E24] via-[#6D1419] to-[#2B090E] text-white shadow-[0_0_28px_rgba(212,175,55,0.55)] xl:flex"
      >
        <div
          ref={ringRef}
          className="absolute inset-0 flex items-center justify-center"
        >
          <MandalaSvg className="h-12 w-12 text-[#F1D382]/65" />
        </div>
        <span className="relative z-10 font-royal text-xs font-bold text-[#F5D98B]">
          {SECTIONS[activeIdx]?.num}
        </span>
      </div>

      {/* Left Fixed Clickable Section Rail */}
      <aside
        aria-label="Section scroll navigation"
        className="pointer-events-none fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-start"
      >
        <div className="pointer-events-auto relative flex flex-col gap-5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 px-2.5 py-4 shadow-xl backdrop-blur-md">
          <div className="absolute left-1/2 top-5 bottom-5 w-0.5 -translate-x-1/2 bg-[var(--border-subtle)]">
            <div
              className="w-full rounded-full bg-gradient-to-b from-[#8B1E24] via-[#D4AF37] to-[#8B1E24] transition-all duration-150"
              style={{ height: `${Math.round(scrollProgress * 100)}%` }}
            />
          </div>

          {SECTIONS.map((sec, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollTo(sec.id)}
                title={sec.label}
                className="group relative z-10 flex h-4 w-4 items-center justify-center"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-all ${
                    isActive
                      ? "scale-125 bg-[#D4AF37] ring-4 ring-[#D4AF37]/25"
                      : "bg-[var(--border-subtle)] group-hover:scale-125 group-hover:bg-[#8B1E24]"
                  }`}
                />
                <span className="pointer-events-none absolute left-8 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-[10px] font-semibold text-[var(--text-primary)] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  {sec.num} • {sec.label}
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}
