"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";
import type { TemplateMetadata } from "@/types/invitation";

export function getDefaultTemplatePreviewSrc(template: TemplateMetadata): string {
  return `/images/template-heroes/${template.id}.png`;
}

export function TemplateHeroPreviewCard({
  template,
  overrideImageUrl,
  featured = false,
  className = "",
}: {
  template: TemplateMetadata;
  overrideImageUrl?: string;
  featured?: boolean;
  className?: string;
}) {
  const [mouse, setMouse] = useState({
    rx: 0,
    ry: 0,
    px: 0,
    py: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({
      rx: -ny * 10,
      ry: nx * 10,
      px: nx * 12,
      py: ny * 12,
      gx: ((e.clientX - rect.left) / rect.width) * 100,
      gy: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const resetMouse = () =>
    setMouse({
      rx: 0,
      ry: 0,
      px: 0,
      py: 0,
      gx: 50,
      gy: 50,
      active: false,
    });

  const d = template.defaultData;
  const previewSrc = overrideImageUrl || getDefaultTemplatePreviewSrc(template);

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMouse}
      animate={{ rotateX: mouse.rx, rotateY: mouse.ry }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      style={{ transformPerspective: 1100 }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-lg transition-shadow duration-300 hover:shadow-2xl ${className}`}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: mouse.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${mouse.gx}% ${mouse.gy}%, rgba(255,255,255,0.22), transparent 65%)`,
        }}
      />

      {/* Captured / Admin-Updated Hero Section Image */}
      <div
        className={`relative overflow-hidden ${
          featured ? "h-72 flex-1 min-h-[260px] lg:min-h-[360px]" : "h-48"
        }`}
        style={{
          background: `linear-gradient(135deg, ${template.palette.primary}, ${template.palette.secondary})`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <motion.img
          src={previewSrc}
          alt={`${template.name} hero preview`}
          animate={{
            x: -mouse.px * 0.5,
            y: -mouse.py * 0.5,
            scale: mouse.active ? 1.08 : 1.01,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
          className="h-full w-full object-cover object-top"
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/50 to-transparent p-4 text-white">
          <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] font-semibold backdrop-blur-md">
            {template.badge}
          </span>
          <span className="rounded-full bg-black/35 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider backdrop-blur-md">
            {d.category}
          </span>
        </div>
      </div>

      {/* Card Footer & Actions */}
      <div className="relative z-10 flex flex-col justify-between p-4">
        <div>
          <h4 className="font-royal text-base font-bold text-[var(--text-primary)]">
            {template.name}
          </h4>
          <p className="mt-1 text-xs text-[var(--text-muted)] line-clamp-2">
            {template.tagline}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2.5">
          <Link
            href={`/templates/${template.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
          >
            <Eye className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            Preview Hero
          </Link>
          <Link
            href={`/dashboard/create?template=${template.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110"
          >
            Use
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
