"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Compass,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Quote,
  ZoomIn,
} from "lucide-react";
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
import { GoldenTimeline } from "@/components/invite/GoldenTimeline";
import { RsvpSection } from "@/components/invite/RsvpSection";
import { FloatingShareBar } from "@/components/invite/FloatingShareBar";
import {
  buildPortraitList,
  TemplateScrollProgress,
} from "@/components/invite/TemplateScrollProgress";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function WedifyEditorialTemplate({
  data,
  isPreview = false,
}: {
  data: InvitationData;
  isPreview?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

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

  const heroBg = data.heroImage?.url || "/images/wedding/couple-royal-1.jpg";
  const galleryPool =
    data.galleryImages.length > 0
      ? data.galleryImages
      : [
          { url: "/images/wedding/royal-mandap-bg.jpg", publicId: "wed-1" },
          { url: "/images/wedding/udaipur-palace-bg.jpg", publicId: "wed-2" },
          { url: "/images/wedding/sangeet-nights-bg.jpg", publicId: "wed-3" },
        ];

  const featuredBannerUrl =
    galleryPool[2]?.url || galleryPool[0]?.url || heroBg;

  const spotlightCards = [
    {
      name: data.partnerOneName || "Groom",
      city: data.venue.city || "Celebration",
      image:
        data.partnerOneImage?.url ||
        galleryPool[0]?.url ||
        "/images/wedding/groom-royal.jpg",
      quote:
        data.welcomeMessage ||
        "Two hearts, one lifelong journey filled with love, laughter, and cherished blessings.",
    },
    {
      name: primaryNames,
      city: formatEventDate(data.mainEventDate),
      image: heroBg,
      quote:
        data.parentsInfo ||
        "With the blessings of our families, we joyfully invite you to celebrate our wedding day.",
    },
    {
      name: data.partnerTwoName || "Bride",
      city: data.venue.name || "Royal Venue",
      image:
        data.partnerTwoImage?.url ||
        galleryPool[1]?.url ||
        "/images/wedding/bride-royal.jpg",
      quote:
        data.specialNote ||
        "Your presence and warm wishes are the greatest gifts as we begin our new chapter together.",
    },
  ];

  const activeSpotlight = spotlightCards[spotlightIndex % spotlightCards.length];
  const prevSpotlight =
    spotlightCards[(spotlightIndex + spotlightCards.length - 1) % spotlightCards.length];
  const nextSpotlight =
    spotlightCards[(spotlightIndex + 1) % spotlightCards.length];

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

      gsap.from(".we-hero-fade", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.to(".we-hero-parallax", {
        y: 60,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: ".we-hero-wrap",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".we-stamp-spin", {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: "none",
      });

      gsap.utils.toArray<HTMLElement>(".we-reveal").forEach((el) => {
        gsap.from(el, {
          y: 44,
          opacity: 0,
          duration: 0.8,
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

  const visibleShowcase = [0, 1, 2].map((offset) => {
    const idx = (carouselOffset + offset) % galleryPool.length;
    const ev = data.events[idx % Math.max(1, data.events.length)];
    return {
      img: galleryPool[idx],
      title: ev?.title || `Celebration Moment 0${idx + 1}`,
      subtitle: ev
        ? `${ev.date} • ${ev.time} at ${ev.venue}`
        : `Captured at ${data.venue.name}, ${data.venue.city}`,
    };
  });

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full overflow-x-clip bg-[#F6F2EE] text-[#1C1B1F]"
    >
      <TemplateScrollProgress barClass="bg-gradient-to-r from-[#141F46] via-[#6B7494] to-[#141F46]" />

      {/* 1. FULL-BLEED CURVED-BOTTOM EDITORIAL HERO */}
      <section className="we-hero-wrap relative flex min-h-[88vh] w-full flex-col justify-between overflow-hidden bg-[#161412] text-white print-avoid-break">
        <div
          className="we-hero-parallax pointer-events-none absolute inset-0 bg-cover bg-center opacity-75"
          style={{
            backgroundImage: `url('${getOptimizedImageUrl(heroBg, 1600)}')`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/75" />

        {/* Minimal Top Header */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
          <span className="font-display text-lg font-medium tracking-wide text-white/95">
            {data.title}
          </span>

          <div className="no-print flex items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("we-story")}
              className="hidden text-xs font-medium tracking-widest text-white/85 uppercase transition hover:text-white sm:inline"
            >
              Story
            </button>
            {data.events.length > 0 && (
              <button
                type="button"
                onClick={() => scrollToSection("we-events")}
                className="hidden text-xs font-medium tracking-widest text-white/85 uppercase transition hover:text-white sm:inline"
              >
                Ceremonies
              </button>
            )}
            <button
              type="button"
              onClick={() => scrollToSection("we-venue")}
              className="hidden text-xs font-medium tracking-widest text-white/85 uppercase transition hover:text-white sm:inline"
            >
              Venue
            </button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/35 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / PDF
            </motion.button>
          </div>
        </div>

        {/* Floating Couple Names */}
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 text-center">
          {data.partnerOneName && data.partnerTwoName && (
            <div className="we-hero-fade flex w-full max-w-2xl items-center justify-between text-xl font-display italic text-white/95 sm:text-3xl">
              <span>{data.partnerOneName}</span>
              <span className="text-xs font-sans not-italic tracking-[0.35em] text-white/75 uppercase">
                {formatEventDate(data.mainEventDate)}
              </span>
              <span>{data.partnerTwoName}</span>
            </div>
          )}
        </div>

        {/* Giant Editorial Wordmark + Curved Arch Bottom */}
        <div className="relative z-10 pt-8 text-center">
          <h1 className="we-hero-fade px-4 font-display text-[13vw] font-normal leading-[0.82] tracking-tight text-white uppercase sm:text-[11vw] lg:text-[9.5rem]">
            {primaryNames}
          </h1>
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="mt-2 block h-10 w-full text-[#F6F2EE] sm:h-16"
          >
            <path
              fill="currentColor"
              d="M0,80 C480,0 960,0 1440,80 L1440,80 L0,80 Z"
            />
          </svg>
        </div>
      </section>

      {/* 2. ASYMMETRIC EDITORIAL STORY & COLLAGE */}
      <section
        id="we-story"
        className="we-reveal mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 print-avoid-break"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Portrait */}
          <div className="flex justify-center lg:col-span-3">
            <motion.button
              type="button"
              whileHover={{ y: -6, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                openPortraitByUrl(
                  data.partnerOneImage?.url || galleryPool[0]?.url
                )
              }
              className="group relative w-48 overflow-hidden rounded-2xl shadow-lg sm:w-52"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(
                    data.partnerOneImage?.url || galleryPool[0]?.url || heroBg,
                    700
                  )}
                  alt={data.partnerOneName || "Groom"}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
              <span className="no-print absolute bottom-2.5 right-2.5 rounded-full bg-white/90 p-1.5 text-[#141F46] opacity-0 shadow transition group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5" />
              </span>
            </motion.button>
          </div>

          {/* Center Story & Navy CTA */}
          <div className="text-center lg:col-span-5 lg:text-left">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[#141F46] uppercase">
              {data.hashtag || formatEventDate(data.mainEventDate)}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#1C1B1F] sm:text-4xl">
              {data.parentsInfo || "Dedicated To Celebrating Our Forever."}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6C6662]">
              {data.welcomeMessage ||
                "Together with our families, we joyfully invite you to join us in celebrating love, traditions, and unforgettable moments."}
            </p>

            <div className="mt-6">
              <CountdownTimer
                targetDate={data.mainEventDate}
                accentClass="text-[#141F46]"
                boxClass="border border-[#E6DFD7] bg-white shadow-sm"
              />
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                scrollToSection(data.events.length > 0 ? "we-events" : "we-venue")
              }
              className="no-print mt-6 inline-flex items-center gap-2 rounded-md bg-[#141F46] px-6 py-2.5 text-xs font-semibold tracking-wide text-white shadow-md transition hover:bg-[#1E2E66]"
            >
              Explore Details
            </motion.button>
          </div>

          {/* Right Overlapping Dual Photo Collage */}
          <div className="relative flex items-center justify-center lg:col-span-4">
            <div className="relative h-72 w-64 sm:w-72">
              <motion.button
                type="button"
                whileHover={{ y: -4, rotate: -2 }}
                onClick={() => openPortraitByUrl(galleryPool[1]?.url || heroBg)}
                className="absolute right-0 top-0 h-40 w-40 overflow-hidden rounded-2xl border-4 border-[#F6F2EE] shadow-lg"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(galleryPool[1]?.url || heroBg, 600)}
                  alt="Wedding detail"
                  className="h-full w-full object-cover"
                />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -4, scale: 1.03 }}
                onClick={() =>
                  openPortraitByUrl(
                    data.partnerTwoImage?.url || galleryPool[0]?.url || heroBg
                  )
                }
                className="absolute bottom-0 left-0 h-48 w-44 overflow-hidden rounded-2xl border-4 border-[#F6F2EE] shadow-xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(
                    data.partnerTwoImage?.url || galleryPool[0]?.url || heroBg,
                    700
                  )}
                  alt={data.partnerTwoName || "Bride"}
                  className="h-full w-full object-cover"
                />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 3-CARD PHOTO SHOWCASE CAROUSEL */}
      <section className="we-reveal mx-auto max-w-6xl px-5 py-14 sm:px-8 print-avoid-break">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-md font-display text-3xl font-medium leading-tight sm:text-4xl">
            Moments Crafted With Love &amp; Tradition.
          </h2>
          <div className="no-print flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() =>
                setCarouselOffset(
                  (c) => (c - 1 + galleryPool.length) % galleryPool.length
                )
              }
              aria-label="Previous showcase"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#141F46]/30 bg-white text-[#141F46] transition hover:bg-[#141F46] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() =>
                setCarouselOffset((c) => (c + 1) % galleryPool.length)
              }
              aria-label="Next showcase"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141F46] text-white transition hover:bg-[#1E2E66]"
            >
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {visibleShowcase.map((card, i) => (
            <motion.div
              key={`${card.img.url}-${i}`}
              whileHover={{ y: -6 }}
              className="group"
            >
              <button
                type="button"
                onClick={() => openPortraitByUrl(card.img.url)}
                className="relative block w-full overflow-hidden rounded-2xl bg-white shadow-md"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(card.img.url, 800)}
                    alt={card.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <span className="no-print absolute bottom-3 right-3 rounded-full bg-white/90 p-2 text-[#141F46] opacity-0 shadow transition group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </button>
              <h3 className="mt-4 font-display text-xl font-medium text-[#1C1B1F]">
                {card.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#6C6662]">
                {card.subtitle}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. WIDE FEATURED BANNER WITH ROTATING CIRCULAR STAMP */}
      <section className="we-reveal mx-auto max-w-6xl px-5 py-10 sm:px-8 print-avoid-break">
        <div className="relative overflow-hidden rounded-3xl shadow-xl">
          <div className="aspect-[16/9] max-h-[520px] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getOptimizedImageUrl(featuredBannerUrl, 1500)}
              alt={primaryNames}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-black/20" />

          {/* Rotating Circular Stamp */}
          <button
            type="button"
            onClick={() => openPortraitByUrl(featuredBannerUrl)}
            aria-label="Inspect featured photo"
            className="no-print group absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#141F46]/85 text-white shadow-2xl backdrop-blur-md transition hover:scale-105 sm:h-32 sm:w-32"
          >
            <svg
              viewBox="0 0 120 120"
              className="we-stamp-spin absolute inset-0 h-full w-full text-white/90"
            >
              <defs>
                <path
                  id="weCirclePath"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="8.2"
                fontWeight="700"
                letterSpacing="2.4"
              >
                <textPath href="#weCirclePath">
                  CELEBRATE WITH US • SAVE THE DATE •
                </textPath>
              </text>
            </svg>
            <ArrowUpRight className="h-5 w-5 text-white transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </section>

      {/* 5. NUMBERED 01 / 02 / 03 CARDS + SCROLL-DRAWN TIMELINE */}
      {data.events.length > 0 && (
        <section
          id="we-events"
          className="we-reveal mx-auto max-w-6xl px-5 py-16 sm:px-8 print-avoid-break"
        >
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-medium sm:text-4xl">
              {primaryNames} Wedding Ceremonies
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {data.events.slice(0, 3).map((ev, idx) => (
              <motion.div
                key={`${ev.title}-${idx}`}
                whileHover={{ y: -6 }}
                className="relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E6DFD7] bg-white p-6 shadow-sm transition hover:shadow-lg"
              >
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#1C1B1F]">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#6C6662]">
                    {ev.date} • {ev.time}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#141F46]">
                    {ev.venue}
                  </p>
                </div>
                <span className="pointer-events-none self-end font-display text-6xl font-bold leading-none text-[#141F46]/15">
                  0{idx + 1}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Scroll-Drawn Top-to-Bottom Vertical Timeline */}
          <div className="mt-14">
            <GoldenTimeline
              events={data.events}
              accentTextClass="text-[#141F46]"
              lineColorClass="bg-gradient-to-b from-[#141F46] via-[#6B7494] to-[#141F46]"
              cardClass="border border-[#E6DFD7] bg-white text-[#1C1B1F]"
              nodeClass="border-[#F6F2EE] bg-[#141F46] shadow-[0_0_12px_rgba(20,31,70,0.45)]"
              iconClass="text-[#141F46]"
            />
          </div>
        </section>
      )}

      {/* 6. COUPLE & FAMILY BLESSINGS SPOTLIGHT SLIDER */}
      <section className="we-reveal mx-auto max-w-6xl px-5 py-16 sm:px-8 print-avoid-break">
        <h2 className="mb-10 text-center font-display text-3xl font-medium sm:text-4xl">
          Couple &amp; Family Blessings
        </h2>

        <div className="grid items-center gap-6 md:grid-cols-12">
          {/* Left Navy Gradient Card */}
          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            onClick={() =>
              setSpotlightIndex(
                (i) => (i - 1 + spotlightCards.length) % spotlightCards.length
              )
            }
            className="hidden h-56 flex-col justify-between rounded-2xl bg-gradient-to-br from-[#6B7494] to-[#141F46] p-5 text-left text-white shadow-lg md:col-span-3 md:flex"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getOptimizedImageUrl(prevSpotlight.image, 300)}
              alt={prevSpotlight.name}
              className="h-12 w-12 rounded-xl object-cover border border-white/30"
            />
            <div>
              <p className="font-display text-lg font-medium">
                {prevSpotlight.name}
              </p>
              <p className="text-[11px] text-white/75">{prevSpotlight.city}</p>
            </div>
          </motion.button>

          {/* Center White Quote Card */}
          <div className="md:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={spotlightIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid items-center gap-5 rounded-3xl border border-[#E6DFD7] bg-white p-5 shadow-xl sm:grid-cols-12"
              >
                <button
                  type="button"
                  onClick={() => openPortraitByUrl(activeSpotlight.image)}
                  className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl sm:col-span-5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(activeSpotlight.image, 700)}
                    alt={activeSpotlight.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </button>
                <div className="sm:col-span-7">
                  <Quote className="h-7 w-7 text-[#141F46]" />
                  <p className="mt-3 text-sm leading-relaxed text-[#1C1B1F]">
                    {activeSpotlight.quote}
                  </p>
                  <p className="mt-4 font-display text-lg font-semibold text-[#141F46]">
                    — {activeSpotlight.name}
                  </p>
                  <p className="text-xs text-[#6C6662]">
                    {activeSpotlight.city}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Navy Gradient Card */}
          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            onClick={() =>
              setSpotlightIndex((i) => (i + 1) % spotlightCards.length)
            }
            className="hidden h-56 flex-col justify-between rounded-2xl bg-gradient-to-br from-[#6B7494] to-[#141F46] p-5 text-left text-white shadow-lg md:col-span-3 md:flex"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getOptimizedImageUrl(nextSpotlight.image, 300)}
              alt={nextSpotlight.name}
              className="h-12 w-12 rounded-xl object-cover border border-white/30"
            />
            <div>
              <p className="font-display text-lg font-medium">
                {nextSpotlight.name}
              </p>
              <p className="text-[11px] text-white/75">{nextSpotlight.city}</p>
            </div>
          </motion.button>
        </div>

        <div className="no-print mt-6 flex justify-center gap-2">
          <button
            type="button"
            onClick={() =>
              setSpotlightIndex(
                (i) => (i - 1 + spotlightCards.length) % spotlightCards.length
              )
            }
            aria-label="Previous spotlight"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#141F46]/30 bg-white text-[#141F46] transition hover:bg-[#141F46] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setSpotlightIndex((i) => (i + 1) % spotlightCards.length)
            }
            aria-label="Next spotlight"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141F46] text-white transition hover:bg-[#1E2E66]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 7. SEPARATE VENUE + GOOGLE MAP & FAMILY CONTACTS */}
      {data.sectionSettings?.showVenue !== false && (
        <section
          id="we-venue"
          className="we-reveal mx-auto max-w-6xl px-5 py-12 sm:px-8 print-avoid-break"
        >
          <div className="mb-8">
            <span className="text-xs font-bold tracking-[0.22em] text-[#141F46] uppercase">
              Destination &amp; Directions
            </span>
            <h2 className="mt-1 font-display text-3xl font-medium sm:text-4xl">
              Venue Location
            </h2>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-3xl border border-[#E6DFD7] bg-white p-7 shadow-sm lg:col-span-5">
              <div>
                <h3 className="font-display text-3xl font-medium text-[#1C1B1F]">
                  {data.venue.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6C6662]">
                  {data.venue.address}
                </p>
                {data.venue.city && (
                  <p className="mt-1 text-sm font-semibold text-[#141F46]">
                    {data.venue.city}
                  </p>
                )}
              </div>
              <a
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
                className="no-print mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-[#141F46] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#1E2E66]"
              >
                <Compass className="h-4 w-4" />
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#E6DFD7] bg-white p-2 shadow-sm lg:col-span-7">
              <iframe
                title={`Google Map for ${data.venue.name}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  [data.venue.name, data.venue.address, data.venue.city]
                    .filter(Boolean)
                    .join(", ")
                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="h-full min-h-[300px] w-full rounded-2xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      )}

      {data.contacts.length > 0 && (
        <section className="we-reveal mx-auto max-w-6xl px-5 py-10 sm:px-8 print-avoid-break">
          <h2 className="mb-6 font-display text-3xl font-medium">
            Family Contacts
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.contacts.map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                className="flex items-center justify-between rounded-2xl border border-[#E6DFD7] bg-white p-4 shadow-sm"
              >
                <div>
                  <p className="text-sm font-bold text-[#1C1B1F]">{c.name}</p>
                  <p className="text-xs text-[#6C6662]">{c.relation}</p>
                </div>
                <div className="no-print flex gap-2">
                  <a
                    href={`tel:${c.phone}`}
                    className="rounded-full bg-[#141F46] p-2 text-white"
                    aria-label={`Call ${c.name}`}
                  >
                    <Phone className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-emerald-700 p-2 text-white"
                    aria-label={`WhatsApp ${c.name}`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* RSVP & FULL GALLERY */}
      {data.rsvpEnabled && (
        <section className="we-reveal no-print mx-auto max-w-4xl px-5 py-12 sm:px-8">
          <RsvpSection
            slug={data.slug}
            isPreview={isPreview}
            cardClass="border border-[#E6DFD7] bg-white text-[#1C1B1F] rounded-3xl"
            buttonClass="bg-[#141F46] text-white"
          />
        </section>
      )}

      {data.galleryImages.length > 0 && (
        <section className="we-reveal mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-medium">
            Photo Gallery
          </h2>
          <GalleryLightbox images={data.galleryImages.slice(0, 6)} />
        </section>
      )}

      {/* 8. EDITORIAL WORDMARK FOOTER */}
      <footer className="mt-10 border-t border-[#E6DFD7] bg-white px-5 pb-24 pt-12 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="border-b border-[#E6DFD7] pb-6 font-display text-5xl font-normal tracking-tight text-[#141F46] uppercase sm:text-7xl">
            {primaryNames}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6C6662]">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#141F46]" />
              <span>
                {data.venue.name}, {data.venue.city} •{" "}
                {formatEventDate(data.mainEventDate)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="no-print inline-flex items-center gap-1.5 font-semibold text-[#141F46] hover:underline"
            >
              Scroll to the Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>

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
