"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { Sparkles } from "lucide-react";

interface WaxSealEnvelopeProps {
  initials: string;
  occasionTitle: string;
  coupleNames: string;
  accentColor?: string;
  onOpened: () => void;
}

/**
 * Luxury 3D embossed ivory & gold wax-seal envelope opening animation
 * inspired by royal wedding e-invites: click the wax seal to trigger a golden
 * light flare, 3D flap fold-open, and smooth card reveal.
 */
export function WaxSealEnvelope({
  initials,
  occasionTitle,
  coupleNames,
  accentColor = "#C9A14A",
  onOpened,
}: WaxSealEnvelopeProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const topFlapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);

    const tl = gsap.timeline({
      onComplete: () => {
        onOpened();
      },
    });

    tl.to(sealRef.current, {
      scale: 1.18,
      opacity: 0,
      duration: 0.45,
      ease: "power2.in",
    })
      .to(
        glowRef.current,
        {
          opacity: 1,
          scale: 1.6,
          duration: 0.6,
          ease: "power2.out",
        },
        "<0.1"
      )
      .to(
        topFlapRef.current,
        {
          rotateX: -175,
          duration: 0.9,
          ease: "power3.inOut",
        },
        "<0.15"
      )
      .to(
        overlayRef.current,
        {
          opacity: 0,
          scale: 1.06,
          duration: 0.65,
          ease: "power2.out",
        },
        "-=0.25"
      );
  };

  return (
    <div
      ref={overlayRef}
      style={{ perspective: "1400px" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#F4ECE1] p-4 dark:bg-[#140D0E]"
    >
      {/* Subtle Embossed Floral Envelope Body */}
      <div className="relative h-[86vh] max-h-[680px] w-full max-w-[420px] overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-b from-[#FAF5ED] via-[#F3EADF] to-[#EAE0D0] shadow-[0_30px_80px_rgba(45,20,24,0.28)]">
        {/* Radial Golden Light Burst from behind the seal */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,230,150,0.95) 0%, rgba(212,175,55,0.45) 45%, transparent 75%)",
          }}
        />

        {/* Embossed Mandala / Floral Filigree Watermark */}
        <svg
          viewBox="0 0 400 600"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          fill="none"
        >
          <circle cx="200" cy="300" r="145" stroke="#D5C5AE" strokeWidth="1.2" />
          <circle cx="200" cy="300" r="115" stroke="#D5C5AE" strokeWidth="1" strokeDasharray="4 6" />
          <path d="M0 0 L200 300 L400 0" stroke="#D8C8B2" strokeWidth="1.5" />
          <path d="M0 600 L200 300 L400 600" stroke="#D8C8B2" strokeWidth="1.5" />
          <path d="M0 0 L200 300 L0 600" stroke="#DFD1BE" strokeWidth="1" />
          <path d="M400 0 L200 300 L400 600" stroke="#DFD1BE" strokeWidth="1" />
        </svg>

        {/* Top Triangular Flap (3D Animated) */}
        <div
          ref={topFlapRef}
          style={{
            transformOrigin: "top center",
            transformStyle: "preserve-3d",
            clipPath: "polygon(0 0, 100% 0, 50% 54%)",
          }}
          className="absolute inset-0 z-10 bg-gradient-to-b from-[#FCF8F2] to-[#EFE5D5] shadow-md"
        >
          <div className="flex h-1/2 flex-col items-center justify-center pt-6 text-center">
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#8E734B] uppercase">
              {occasionTitle}
            </p>
            <p className="mt-1 font-display text-lg italic text-[#6E5535]">
              {coupleNames}
            </p>
          </div>
        </div>

        {/* 3D Gold Wax Seal Button */}
        <div className="relative z-20 flex h-full flex-col items-center justify-center">
          <button
            ref={sealRef}
            type="button"
            onClick={handleOpen}
            aria-label="Tap wax seal to open invitation"
            className="group relative flex h-28 w-28 items-center justify-center rounded-full shadow-[0_12px_30px_rgba(140,100,30,0.45)] transition-transform hover:scale-105 active:scale-95"
            style={{
              background: `radial-gradient(circle at 32% 30%, #FFF3C4 0%, ${accentColor} 55%, #8F6B24 100%)`,
            }}
          >
            <span className="absolute inset-1.5 rounded-full border border-white/50" />
            <span className="absolute inset-3 rounded-full border border-[#6E4F15]/30" />
            <span className="font-display text-2xl font-bold italic tracking-wider text-[#4B340E]">
              {initials}
            </span>
          </button>

          <p className="mt-40 flex items-center gap-1.5 rounded-full bg-white/75 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#6E5535] uppercase shadow-sm backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#C9A14A]" />
            Tap Wax Seal To Open
          </p>
        </div>
      </div>
    </div>
  );
}
