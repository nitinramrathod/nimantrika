"use client";

import { useEffect, useRef } from "react";

interface ThreeDParticleCanvasProps {
  color?: string;
  secondaryColor?: string;
  count?: number;
}

interface Particle3D {
  x: number;
  y: number;
  z: number;
  size: number;
  isSecondary: boolean;
}

/**
 * Lightweight 3D-projected particle depth field (Three.js-style Z-tunnel)
 * that accelerates smoothly as the user scrolls down the invitation.
 */
export function ThreeDParticleCanvas({
  color = "rgba(212, 175, 55, 0.75)",
  secondaryColor = "rgba(230, 126, 34, 0.55)",
  count = 110,
}: ThreeDParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const depth = 1000;

    const particles: Particle3D[] = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * width * 1.8,
      y: (Math.random() - 0.5) * height * 1.8,
      z: Math.random() * depth,
      size: 1.5 + Math.random() * 2.8,
      isSecondary: i % 3 === 0,
    }));

    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    let rafId = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      scrollBoost = Math.min(24, scrollBoost + delta * 0.25);
      lastScrollY = currentY;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const speed = 1.4 + scrollBoost;
      scrollBoost *= 0.92;

      const cx = width / 2;
      const cy = height / 2;

      for (const p of particles) {
        p.z -= speed;
        if (p.z <= 1) {
          p.z = depth;
          p.x = (Math.random() - 0.5) * width * 1.8;
          p.y = (Math.random() - 0.5) * height * 1.8;
        }

        const scale = 380 / p.z;
        const sx = cx + p.x * scale;
        const sy = cy + p.y * scale;
        const radius = Math.max(0.5, p.size * scale * 0.7);
        const alpha = Math.min(1, (1 - p.z / depth) * 1.1);

        if (sx >= -20 && sx <= width + 20 && sy >= -20 && sy <= height + 20) {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.isSecondary ? secondaryColor : color;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [color, secondaryColor, count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
