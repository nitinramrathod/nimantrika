"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

interface ScratchCardProps {
  value: string;
  label: string;
  forceRevealed: boolean;
  onScratchReveal: () => void;
}

function ScratchCard({
  value,
  label,
  forceRevealed,
  onScratchReveal,
}: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const isDrawingRef = useRef(false);
  const strokesRef = useRef(0);

  useEffect(() => {
    if (forceRevealed) {
      setRevealed(true);
    }
  }, [forceRevealed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = (canvas.width = 160);
    const h = (canvas.height = 160);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#E7C97B");
    grad.addColorStop(0.5, "#F6E3A8");
    grad.addColorStop(1, "#C59B38");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle shimmer dots
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * w,
        Math.random() * h,
        1 + Math.random() * 2,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }, [revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    strokesRef.current += 1;
    if (strokesRef.current > 18) {
      setRevealed(true);
      onScratchReveal();
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#FFFBF2] shadow-md sm:h-28 sm:w-28 dark:bg-[#1D1214]">
        {/* Hidden Date Value */}
        <div className="flex h-full w-full items-center justify-center px-2 text-center font-display text-2xl font-bold text-[#8B1E24] sm:text-3xl dark:text-[#F5D98B]">
          {value}
        </div>

        {/* Gold Foil Scratch Overlay */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              isDrawingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (isDrawingRef.current) scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
            }}
            onPointerLeave={() => {
              isDrawingRef.current = false;
            }}
            className="absolute inset-0 h-full w-full cursor-pointer touch-none transition-opacity duration-500"
          />
        )}
      </div>
      <span className="mt-2 text-[10px] font-bold tracking-[0.25em] uppercase opacity-70">
        {label}
      </span>
    </div>
  );
}

/**
 * Interactive "Scratch to reveal the date" section (DAY | MONTH | YEAR)
 * inspired by luxury wedding invitations.
 */
export function ScratchRevealDate({ dateIso }: { dateIso: string }) {
  const [forceRevealed, setForceRevealed] = useState(false);

  const d = new Date(dateIso);
  const valid = !Number.isNaN(d.getTime());
  const day = valid ? String(d.getDate()).padStart(2, "0") : "18";
  const month = valid
    ? new Intl.DateTimeFormat("en-US", { month: "long" }).format(d)
    : "February";
  const year = valid ? String(d.getFullYear()) : "2027";

  return (
    <div className="flex flex-col items-center text-center">
      <p className="font-display text-3xl italic sm:text-4xl">The Date</p>
      <p className="mt-1 flex items-center gap-1.5 text-xs tracking-widest uppercase opacity-75">
        <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
        Scratch to reveal the date
        <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
      </p>

      <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-5">
        <ScratchCard
          value={day}
          label="Day"
          forceRevealed={forceRevealed}
          onScratchReveal={() => {}}
        />
        <ScratchCard
          value={month}
          label="Month"
          forceRevealed={forceRevealed}
          onScratchReveal={() => {}}
        />
        <ScratchCard
          value={year}
          label="Year"
          forceRevealed={forceRevealed}
          onScratchReveal={() => {}}
        />
      </div>

      {!forceRevealed && (
        <button
          type="button"
          onClick={() => setForceRevealed(true)}
          className="mt-5 text-[11px] font-semibold tracking-wider underline opacity-65 transition hover:opacity-100"
        >
          Tap to reveal all
        </button>
      )}
    </div>
  );
}
