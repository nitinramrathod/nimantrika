"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ChevronDown,
  Compass,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Sparkles,
  Users,
  ZoomIn,
} from "lucide-react";
import { GoldenTimeline } from "@/components/invite/GoldenTimeline";
import type { InvitationData } from "@/types/invitation";
import {
  formatEventDate,
  formatPhoneForWhatsApp,
  getOptimizedImageUrl,
} from "@/lib/utils";
import { CountdownTimer } from "@/components/invite/CountdownTimer";
import {
  FullScreenImageModal,
  GalleryLightbox,
} from "@/components/invite/GalleryLightbox";
import { RsvpSection } from "@/components/invite/RsvpSection";
import { FloatingShareBar } from "@/components/invite/FloatingShareBar";
import {
  buildPortraitList,
  TemplateScrollProgress,
} from "@/components/invite/TemplateScrollProgress";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ModernGlassTemplate({
  data,
  isPreview = false,
}: {
  data: InvitationData;
  isPreview?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [blessingsOpen, setBlessingsOpen] = useState(true);

  const primaryNames =
    data.partnerOneName && data.partnerTwoName
      ? `${data.partnerOneName} & ${data.partnerTwoName}`
      : data.hostNames || data.title;

  const portraits = buildPortraitList(data);
  const openPortraitByUrl = (url?: string) => {
    if (!url) return;
    const idx = portraits.findIndex((p) => p.url === url);
    setModalIndex(idx >= 0 ? idx : 0);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.to(".mg-aurora-1", {
        x: 60,
        y: -40,
        scale: 1.12,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".mg-aurora-2", {
        x: -50,
        y: 50,
        scale: 1.08,
        duration: 8.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".mg-halo-spin", {
        rotation: 360,
        duration: 24,
        repeat: -1,
        ease: "none",
      });

      gsap.from(".mg-hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".mg-reveal").forEach((el) => {
        gsap.from(el, {
          y: 48,
          rotateX: 8,
          scale: 0.97,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      style={{ perspective: "1400px" }}
      className="relative min-h-screen w-full overflow-x-clip bg-[#070B19] text-white"
    >
      <TemplateScrollProgress barClass="bg-gradient-to-r from-[#9B7BFF] via-[#50D9E8] to-[#9B7BFF]" />

      {/* Futuristic Mesh & Aurora Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/images/wedding/modern-glass-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(155,123,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(80,217,232,0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="mg-aurora-1 pointer-events-none fixed -left-32 top-10 z-0 h-[420px] w-[420px] rounded-full bg-[#9B7BFF]/25 blur-[130px]" />
      <div className="mg-aurora-2 pointer-events-none fixed -right-32 bottom-10 z-0 h-[440px] w-[440px] rounded-full bg-[#50D9E8]/20 blur-[140px]" />
      <div className="pointer-events-none fixed left-1/2 top-1/2 z-0 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#34245B]/40 blur-[150px]" />

      {/* Floating Glass Top Dock */}
      <div className="no-print sticky top-3 z-30 mx-auto max-w-6xl px-4 pt-3 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#10172A]/75 px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#9B7BFF] to-[#50D9E8] text-[#070B19]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-bold tracking-[0.26em] text-[#50D9E8] uppercase">
                {data.title}
              </p>
              <p className="text-xs font-semibold text-white/90">
                {primaryNames}
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {[
              { id: "mg-couple", label: "Couple" },
              ...(data.events.length > 0
                ? [{ id: "mg-events", label: "Schedule" }]
                : []),
              ...(data.sectionSettings?.showVenue !== false
                ? [{ id: "mg-venue", label: "Venue" }]
                : []),
              ...(data.contacts.length > 0
                ? [{ id: "mg-contacts", label: "Contacts" }]
                : []),
              ...(data.galleryImages.length > 0
                ? [{ id: "mg-gallery", label: "Gallery" }]
                : []),
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-xl px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-[#50D9E8]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#9B7BFF] to-[#50D9E8] px-4 py-2 text-xs font-bold text-[#070B19] shadow-[0_0_20px_rgba(80,217,232,0.35)]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </motion.button>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-20 px-4 pb-28 pt-6 sm:px-8">
        {/* FULL-SCREEN SPATIAL HERO */}
        <header className="flex min-h-[84vh] flex-col justify-center print-avoid-break">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Typographic & Countdown Console */}
            <div className="lg:col-span-7">
              <div className="mg-hero-stagger inline-flex items-center gap-2 rounded-full border border-[#50D9E8]/35 bg-[#50D9E8]/10 px-4 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#50D9E8]" />
                <span className="text-xs font-bold tracking-[0.22em] text-[#50D9E8] uppercase">
                  {formatEventDate(data.mainEventDate)} • {data.venue.city}
                </span>
              </div>

              <div className="mg-hero-stagger mt-6">
                {data.partnerOneName && data.partnerTwoName ? (
                  <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
                    <span className="block bg-gradient-to-r from-white via-slate-100 to-[#50D9E8] bg-clip-text text-transparent">
                      {data.partnerOneName}
                    </span>
                    <span className="my-1 inline-flex items-center gap-3 text-2xl font-normal text-[#9B7BFF] sm:text-3xl">
                      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#9B7BFF]" />
                      &amp;
                      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#50D9E8]" />
                    </span>
                    <span className="block bg-gradient-to-r from-[#9B7BFF] via-white to-slate-200 bg-clip-text text-transparent">
                      {data.partnerTwoName}
                    </span>
                  </h1>
                ) : (
                  <h1 className="font-display text-5xl font-bold leading-tight sm:text-7xl">
                    {primaryNames}
                  </h1>
                )}
              </div>

              {data.hashtag && (
                <p className="mg-hero-stagger mt-4 inline-block rounded-xl border border-[#9B7BFF]/30 bg-[#9B7BFF]/10 px-3.5 py-1 text-sm font-semibold text-[#C4B5FD]">
                  {data.hashtag}
                </p>
              )}

              {/* Glass Countdown Console */}
              <div className="mg-hero-stagger mt-8 rounded-3xl border border-white/15 bg-white/[0.06] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:max-w-lg">
                <div className="mb-3 flex items-center justify-between text-[11px] font-bold tracking-[0.2em] text-slate-300 uppercase">
                  <span>Celebration Countdown</span>
                  <span className="text-[#50D9E8]">{data.venue.name}</span>
                </div>
                <CountdownTimer
                  targetDate={data.mainEventDate}
                  accentClass="text-[#50D9E8]"
                  boxClass="border border-white/15 bg-[#070B19]/60 backdrop-blur-md"
                />
              </div>

              <div className="mg-hero-stagger no-print mt-7 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection("mg-events")}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-bold tracking-wider text-white backdrop-blur-md transition hover:border-[#50D9E8]/60 hover:bg-white/15"
                >
                  Explore Events
                  <ArrowDown className="h-3.5 w-3.5 text-[#50D9E8]" />
                </motion.button>
                {data.venue.mapUrl && (
                  <motion.a
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    href={data.venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#50D9E8]/35 bg-[#50D9E8]/10 px-5 py-2.5 text-xs font-bold tracking-wider text-[#50D9E8] transition hover:bg-[#50D9E8]/20"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    Venue Map
                  </motion.a>
                )}
              </div>
            </div>

            {/* Right Orbital Glass Portrait Stage */}
            <div className="mg-hero-stagger flex justify-center lg:col-span-5">
              {data.heroImage?.url ? (
                <div className="relative flex items-center justify-center">
                  {/* Rotating Conic Halo */}
                  <div
                    aria-hidden="true"
                    className="mg-halo-spin absolute -inset-4 rounded-[2.6rem] bg-gradient-to-tr from-[#9B7BFF]/45 via-transparent to-[#50D9E8]/45 blur-md"
                  />
                  <motion.button
                    type="button"
                    whileHover={{ y: -6, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => openPortraitByUrl(data.heroImage?.url)}
                    className="group relative w-72 overflow-hidden rounded-[2.2rem] border border-white/25 bg-white/10 p-2.5 shadow-[0_25px_65px_rgba(0,0,0,0.6)] backdrop-blur-2xl sm:w-80"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-[1.7rem]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getOptimizedImageUrl(data.heroImage.url, 900)}
                        alt={primaryNames}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between rounded-2xl border border-white/10 bg-[#070B19]/75 px-4 py-2.5 text-left backdrop-blur-md">
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.2em] text-[#50D9E8] uppercase">
                          Save the Date
                        </p>
                        <p className="text-xs font-semibold text-white">
                          {formatEventDate(data.mainEventDate)}
                        </p>
                      </div>
                      <span className="no-print rounded-full bg-white/10 p-2 text-[#50D9E8] transition group-hover:bg-[#50D9E8] group-hover:text-[#070B19]">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>
                  </motion.button>
                </div>
              ) : (
                <div className="flex h-80 w-72 flex-col items-center justify-center rounded-[2.2rem] border border-white/20 bg-white/5 p-8 text-center backdrop-blur-2xl">
                  <Heart className="h-10 w-10 text-[#9B7BFF]" />
                  <p className="mt-4 font-display text-2xl font-bold">
                    {primaryNames}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    {formatEventDate(data.mainEventDate)}
                  </p>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* COUPLE SPOTLIGHT & EXPANDABLE BLESSINGS */}
        <section id="mg-couple" className="mg-reveal scroll-mt-24 print-avoid-break">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-[0.28em] text-[#50D9E8] uppercase">
                The Couple &amp; Families
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
                Two Souls, One Celebration
              </h2>
            </div>
            {(data.parentsInfo || data.welcomeMessage) && (
              <button
                type="button"
                onClick={() => setBlessingsOpen((prev) => !prev)}
                className="no-print inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:border-[#9B7BFF]"
              >
                <Users className="h-3.5 w-3.5 text-[#9B7BFF]" />
                {blessingsOpen ? "Hide Blessings" : "Show Blessings"}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    blessingsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {data.partnerOneImage?.url && (
              <motion.button
                type="button"
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => openPortraitByUrl(data.partnerOneImage?.url)}
                className="group relative flex items-center gap-5 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-5 text-left shadow-xl backdrop-blur-2xl transition hover:border-[#9B7BFF]/70"
              >
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-[#9B7BFF]/70">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerOneImage.url, 600)}
                    alt={data.partnerOneName || "Groom"}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1">
                  <span className="inline-block rounded-full bg-[#9B7BFF]/20 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-[#C4B5FD] uppercase">
                    Groom
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {data.partnerOneName || "Groom"}
                  </h3>
                  <p className="no-print mt-1 inline-flex items-center gap-1 text-xs text-slate-400 group-hover:text-[#50D9E8]">
                    <ZoomIn className="h-3 w-3" /> Tap to view portrait
                  </p>
                </div>
              </motion.button>
            )}

            {data.partnerTwoImage?.url && (
              <motion.button
                type="button"
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => openPortraitByUrl(data.partnerTwoImage?.url)}
                className="group relative flex items-center gap-5 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-5 text-left shadow-xl backdrop-blur-2xl transition hover:border-[#50D9E8]/70"
              >
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-[#50D9E8]/70">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerTwoImage.url, 600)}
                    alt={data.partnerTwoName || "Bride"}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1">
                  <span className="inline-block rounded-full bg-[#50D9E8]/20 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-[#50D9E8] uppercase">
                    Bride
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {data.partnerTwoName || "Bride"}
                  </h3>
                  <p className="no-print mt-1 inline-flex items-center gap-1 text-xs text-slate-400 group-hover:text-[#50D9E8]">
                    <ZoomIn className="h-3 w-3" /> Tap to view portrait
                  </p>
                </div>
              </motion.button>
            )}
          </div>

          <AnimatePresence initial={false}>
            {blessingsOpen && (data.parentsInfo || data.welcomeMessage) && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="rounded-3xl border border-white/15 bg-gradient-to-r from-[#9B7BFF]/10 via-white/[0.06] to-[#50D9E8]/10 p-7 text-center backdrop-blur-2xl">
                  {data.parentsInfo && (
                    <p className="font-display text-xl leading-relaxed text-slate-100 sm:text-2xl">
                      {data.parentsInfo}
                    </p>
                  )}
                  {data.welcomeMessage && (
                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                      {data.welcomeMessage}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* SEPARATE SCROLL-DRAWN CEREMONY TIMELINE (HALDI, SANGEET, WEDDING, RECEPTION) */}
        {data.events.length > 0 && (
          <section id="mg-events" className="mg-reveal scroll-mt-24 print-avoid-break">
            <div className="mb-10 text-center">
              <span className="text-xs font-bold tracking-[0.28em] text-[#9B7BFF] uppercase">
                Celebration Itinerary
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
                Ceremony Timeline
              </h2>
            </div>

            <GoldenTimeline
              events={data.events}
              accentTextClass="text-[#50D9E8]"
              lineColorClass="bg-gradient-to-b from-[#9B7BFF] via-[#50D9E8] to-[#9B7BFF]"
              cardClass="border border-white/20 bg-white/[0.07] text-white backdrop-blur-2xl"
              nodeClass="border-[#070B19] bg-[#50D9E8] shadow-[0_0_16px_rgba(80,217,232,0.9)]"
              iconClass="text-[#9B7BFF]"
            />
          </section>
        )}

        {/* DEDICATED VENUE LOCATION WITH LIVE GOOGLE MAP */}
        {data.sectionSettings?.showVenue !== false && (
        <section id="mg-venue" className="mg-reveal scroll-mt-24 print-avoid-break">
          <div className="mb-8">
            <span className="text-xs font-bold tracking-[0.28em] text-[#50D9E8] uppercase">
              Destination &amp; Directions
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              Venue Location
            </h2>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            {/* Address Card Beside Map */}
            <motion.div
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-8 backdrop-blur-2xl lg:col-span-5"
            >
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#50D9E8]/35 bg-[#50D9E8]/10 px-3 py-1 text-[11px] font-bold tracking-[0.22em] text-[#50D9E8] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  Venue Address
                </span>
                <h3 className="mt-4 font-display text-3xl font-bold text-white">
                  {data.venue.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {data.venue.address}
                </p>
                {data.venue.city && (
                  <p className="mt-1 text-sm font-semibold text-[#50D9E8]">
                    {data.venue.city}
                  </p>
                )}

                <div className="mt-5 rounded-2xl border border-white/10 bg-[#070B19]/50 p-4">
                  <p className="text-[10px] font-bold tracking-widest text-[#9B7BFF] uppercase">
                    Main Ceremony Date
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {formatEventDate(data.mainEventDate)}
                  </p>
                </div>
              </div>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={
                  data.venue.mapUrl ||
                  `https://maps.google.com/?q=${encodeURIComponent(
                    [data.venue.name, data.venue.address, data.venue.city]
                      .filter(Boolean)
                      .join(", ")
                  )}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="no-print mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#50D9E8] to-[#9B7BFF] px-6 py-3 text-xs font-bold text-[#070B19] shadow-[0_0_25px_rgba(80,217,232,0.35)]"
              >
                <Compass className="h-4 w-4" />
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>
            </motion.div>

            {/* Actual Embedded Google Map UI */}
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/[0.06] p-2 shadow-2xl backdrop-blur-2xl lg:col-span-7">
              <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-[1.35rem] bg-[#0B1224]">
                <iframe
                  title={`Google Map for ${data.venue.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    [data.venue.name, data.venue.address, data.venue.city]
                      .filter(Boolean)
                      .join(", ")
                  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="h-full min-h-[340px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
        )}

        {/* SEPARATE FAMILY CONTACTS SECTION */}
        {data.contacts.length > 0 && (
          <section id="mg-contacts" className="mg-reveal scroll-mt-24 print-avoid-break">
            <div className="mb-8">
              <span className="text-xs font-bold tracking-[0.28em] text-[#9B7BFF] uppercase">
                With Warm Regards
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
                Family Contacts
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.contacts.map((c, idx) => (
                <motion.div
                  key={`${c.name}-${idx}`}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-lg backdrop-blur-2xl transition hover:border-[#9B7BFF]/60"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#9B7BFF]/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#C4B5FD] uppercase">
                      {c.relation}
                    </span>
                    <p className="mt-2 text-base font-bold text-white">
                      {c.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">{c.phone}</p>
                  </div>
                  <div className="no-print flex gap-2">
                    <motion.a
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.94 }}
                      href={`tel:${c.phone}`}
                      aria-label={`Call ${c.name}`}
                      className="rounded-full bg-[#9B7BFF] p-2.5 text-[#070B19] shadow-md"
                    >
                      <Phone className="h-4 w-4" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.94 }}
                      href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${c.name}`}
                      className="rounded-full bg-[#50D9E8] p-2.5 text-[#070B19] shadow-md"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* RSVP GLASS PANEL */}
        {data.rsvpEnabled && (
          <section className="mg-reveal no-print">
            <RsvpSection
              slug={data.slug}
              isPreview={isPreview}
              cardClass="border border-white/20 bg-white/[0.08] backdrop-blur-2xl text-white rounded-3xl"
              buttonClass="bg-gradient-to-r from-[#9B7BFF] to-[#50D9E8] text-[#070B19]"
            />
          </section>
        )}

        {/* GALLERY */}
        {data.galleryImages.length > 0 && (
          <section id="mg-gallery" className="mg-reveal scroll-mt-24">
            <div className="mb-8 text-center">
              <span className="text-xs font-bold tracking-[0.28em] text-[#50D9E8] uppercase">
                Captured Memories
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
                Photo Gallery
              </h2>
            </div>
            <GalleryLightbox images={data.galleryImages.slice(0, 6)} />
          </section>
        )}
      </div>

      <FullScreenImageModal
        images={portraits}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onChangeIndex={setModalIndex}
      />

      <div className="no-print">
        <FloatingShareBar
          slug={data.slug}
          title={primaryNames}
          eventDate={formatEventDate(data.mainEventDate)}
          occasionTitle={data.title}
          isPreview={isPreview}
        />
      </div>
    </div>
  );
}
