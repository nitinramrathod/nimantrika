"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  Compass,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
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

export function SagePolaroidTemplate({
  data,
  isPreview = false,
}: {
  data: InvitationData;
  isPreview?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [hoveredMemoryIdx, setHoveredMemoryIdx] = useState<number | null>(null);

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
          { url: "/images/wedding/royal-mandap-bg.jpg", publicId: "sp-1" },
          { url: "/images/wedding/udaipur-palace-bg.jpg", publicId: "sp-2" },
          { url: "/images/wedding/sangeet-nights-bg.jpg", publicId: "sp-3" },
          { url: "/images/wedding/haldi-marigold-bg.jpg", publicId: "sp-4" },
          { url: "/images/wedding/botanical-floral-bg.jpg", publicId: "sp-5" },
          { url: "/images/wedding/couple-royal-1.jpg", publicId: "sp-6" },
        ];

  const leftPolaroidUrl =
    data.partnerOneImage?.url || galleryPool[0]?.url || "/images/wedding/groom-royal.jpg";
  const rightPolaroidUrl =
    data.partnerTwoImage?.url || galleryPool[1]?.url || "/images/wedding/bride-royal.jpg";
  const eventYear = new Date(data.mainEventDate).getFullYear() || 2027;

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

      gsap.from(".sp-hero-fade", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Continuous floating polaroids in Hero & CTA
      gsap.to(".sp-float-left", {
        y: -14,
        rotation: -8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".sp-float-center", {
        y: -12,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".sp-float-right", {
        y: 14,
        rotation: 8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Multi-speed hero scroll parallax
      gsap.to(".sp-hero-bg-parallax", {
        y: 75,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".sp-hero-wrap",
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      gsap.to(".sp-polaroid-parallax-fast", {
        y: -85,
        ease: "none",
        scrollTrigger: {
          trigger: ".sp-hero-wrap",
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      });

      // Filmstrip horizontal drift on scroll
      gsap.to(".sp-filmstrip-track", {
        x: -36,
        ease: "none",
        scrollTrigger: {
          trigger: ".sp-filmstrip-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Corner polaroids parallax in bottom CTA
      gsap.to(".sp-corner-up", {
        y: -35,
        ease: "none",
        scrollTrigger: {
          trigger: ".sp-corner-stage",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      gsap.to(".sp-corner-down", {
        y: 35,
        ease: "none",
        scrollTrigger: {
          trigger: ".sp-corner-stage",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      // Section scroll reveals
      gsap.utils.toArray<HTMLElement>(".sp-reveal").forEach((el) => {
        gsap.from(el, {
          y: 44,
          scale: 0.97,
          opacity: 0,
          duration: 0.75,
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
      className="relative min-h-screen w-full overflow-x-clip bg-[#F7F6F3] text-[#1F1D1B]"
    >
      <TemplateScrollProgress barClass="bg-gradient-to-r from-[#8E9887] via-[#1F1D1B] to-[#8E9887]" />

      {/* 1. FLOATING POLAROID-TRIO HERO WITH MIST FADE */}
      <section className="sp-hero-wrap relative flex min-h-[94vh] w-full flex-col justify-between overflow-hidden bg-[#262B24] text-[#1F1D1B] print-avoid-break">
        <div
          className="sp-hero-bg-parallax pointer-events-none absolute inset-0 bg-cover bg-center opacity-75"
          style={{
            backgroundImage: `url('${getOptimizedImageUrl(
              galleryPool[0]?.url || "/images/wedding/botanical-floral-bg.jpg",
              1600
            )}')`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-[#F7F6F3]" />

        {/* Translucent Pill Top Nav */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-6 sm:px-8">
          <span className="rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
            {data.title}
          </span>

          <nav className="no-print hidden items-center gap-1 rounded-full border border-white/25 bg-white/15 px-2 py-1 text-xs font-medium text-white backdrop-blur-md sm:flex">
            {[
              { id: "sp-about", label: "About" },
              ...(data.events.length > 0
                ? [{ id: "sp-ceremonies", label: "Ceremonies" }]
                : []),
              { id: "sp-memories", label: "Memories" },
              ...(data.sectionSettings?.showVenue !== false
                ? [{ id: "sp-venue", label: "Venue" }]
                : []),
              ...(data.contacts.length > 0
                ? [{ id: "sp-contacts", label: "Contacts" }]
                : []),
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-full px-3 py-1 transition hover:bg-white/20"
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
            className="no-print inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </motion.button>
        </div>

        {/* 3 Floating Polaroid Frames */}
        <div className="sp-polaroid-parallax-fast relative z-10 mx-auto my-4 flex w-full max-w-4xl items-center justify-center gap-4 px-4 sm:gap-8">
          {/* Left Tilted Polaroid */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.08, rotate: 0 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => openPortraitByUrl(leftPolaroidUrl)}
            className="sp-float-left hidden w-36 -rotate-6 rounded-md bg-white p-2 pb-5 shadow-2xl sm:block md:w-44"
          >
            <div className="aspect-square w-full overflow-hidden rounded-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getOptimizedImageUrl(leftPolaroidUrl, 600)}
                alt={data.partnerOneName || "Groom"}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.button>

          {/* Center Main Couple Polaroid */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -6 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openPortraitByUrl(heroBg)}
            className="sp-float-center group relative w-60 rounded-md bg-white p-3 pb-5 shadow-2xl sm:w-72"
          >
            <div className="aspect-square w-full overflow-hidden rounded-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getOptimizedImageUrl(heroBg, 900)}
                alt={primaryNames}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 font-display text-xl font-medium text-[#1F1D1B]">
              {primaryNames}
            </p>
            <span className="no-print absolute right-4 top-4 rounded-full bg-white/85 p-1.5 text-[#1F1D1B] opacity-0 shadow transition group-hover:opacity-100">
              <ZoomIn className="h-3.5 w-3.5" />
            </span>
          </motion.button>

          {/* Right Tilted Polaroid */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.08, rotate: 0 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => openPortraitByUrl(rightPolaroidUrl)}
            className="sp-float-right hidden w-36 rotate-6 rounded-md bg-white p-2 pb-5 shadow-2xl sm:block md:w-44"
          >
            <div className="aspect-square w-full overflow-hidden rounded-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getOptimizedImageUrl(rightPolaroidUrl, 600)}
                alt={data.partnerTwoName || "Bride"}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.button>
        </div>

        {/* Hero Mist Headline & Countdown */}
        <div className="relative z-10 mx-auto max-w-3xl px-4 pb-12 pt-4 text-center">
          <h1 className="sp-hero-fade font-display text-4xl font-normal leading-tight text-[#1F1D1B] sm:text-6xl">
            Preserve Every Moment Of Your{" "}
            <span className="italic">Special Day</span>
          </h1>
          <p className="sp-hero-fade mt-3 text-xs font-medium tracking-wider text-[#55524D] uppercase sm:text-sm">
            {formatEventDate(data.mainEventDate)} • {data.venue.name},{" "}
            {data.venue.city}
          </p>

          <div className="sp-hero-fade mx-auto mt-6 max-w-md">
            <CountdownTimer
              targetDate={data.mainEventDate}
              accentClass="text-[#1F1D1B]"
              boxClass="border border-[#1F1D1B]/10 bg-white/85 backdrop-blur-md shadow-sm"
            />
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() =>
              scrollToSection(
                data.events.length > 0 ? "sp-ceremonies" : "sp-about"
              )
            }
            className="sp-hero-fade no-print mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F1D1B] px-7 py-2.5 text-xs font-semibold text-white shadow-lg"
          >
            Begin The Celebration
          </motion.button>
        </div>
      </section>

      {/* 2. ASYMMETRIC ABOUT & BLESSINGS */}
      <section
        id="sp-about"
        className="sp-reveal mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 print-avoid-break"
      >
        <div className="grid items-start gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <span className="text-xs font-semibold tracking-wider text-[#6A6760] uppercase">
              About Us
            </span>
          </div>

          <div className="md:col-span-6">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              onClick={() => openPortraitByUrl(leftPolaroidUrl)}
              className="group relative block w-full overflow-hidden rounded-2xl shadow-lg"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(leftPolaroidUrl, 800)}
                  alt={data.partnerOneName || "Couple"}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
            </motion.button>

            <h2 className="mt-6 font-display text-3xl font-normal leading-snug text-[#1F1D1B]">
              {data.parentsInfo ||
                "Crafting Unforgettable Celebrations Of Love And Unity."}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6A6760]">
              {data.welcomeMessage ||
                "Together with our families, we joyfully invite you to witness and bless our union as we step into a lifetime of togetherness."}
            </p>
          </div>

          <div className="md:col-span-3">
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              onClick={() => openPortraitByUrl(rightPolaroidUrl)}
              className="block w-full overflow-hidden rounded-2xl shadow-md"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(rightPolaroidUrl, 600)}
                  alt={data.partnerTwoName || "Bride"}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.button>
            <p className="mt-3 text-xs leading-relaxed text-[#6A6760]">
              {data.hashtag
                ? `Share your memories with ${data.hashtag}`
                : "Every ritual and smile thoughtfully curated for our loved ones."}
            </p>
          </div>
        </div>
      </section>

      {/* 3. CAPTURE YOUR PERFECT MOMENTS (3-CARD GRID) */}
      <section className="sp-reveal mx-auto max-w-6xl px-5 py-12 sm:px-8 print-avoid-break">
        <h2 className="mb-10 text-center font-display text-4xl font-normal text-[#1F1D1B] sm:text-5xl">
          Capture Your Perfect Moments
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {[0, 1, 2].map((idx) => {
            const img = galleryPool[idx % galleryPool.length];
            const ev = data.events[idx];
            return (
              <motion.div
                key={`moment-${idx}`}
                whileHover={{ y: -6 }}
                className="group rounded-2xl bg-white p-4 shadow-sm transition-shadow hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => openPortraitByUrl(img.url)}
                  className="block w-full overflow-hidden rounded-xl"
                >
                  <div className="aspect-square w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getOptimizedImageUrl(img.url, 700)}
                      alt={ev?.title || `Moment ${idx + 1}`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>
                </button>
                <h3 className="mt-4 font-display text-xl font-medium text-[#1F1D1B]">
                  {ev?.title || `Sacred Ritual 0${idx + 1}`}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6A6760]">
                  {ev
                    ? `${ev.date} • ${ev.time} at ${ev.venue}`
                    : `Held at ${data.venue.name}, ${data.venue.city}`}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. FILMSTRIP RIBBON GALLERY */}
      <section
        id="sp-memories"
        className="sp-filmstrip-section sp-reveal mx-auto max-w-6xl overflow-hidden px-5 py-16 sm:px-8 print-avoid-break"
      >
        <div className="mb-10 grid items-end gap-4 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <h2 className="font-display text-3xl font-normal leading-tight sm:text-4xl">
              Let&apos;s Create Beautiful Memories Together
            </h2>
          </div>
          <div className="sm:col-span-6 sm:text-right">
            <p className="text-xs leading-relaxed text-[#6A6760]">
              Explore our curated collection of moments captured through our
              journey together.
            </p>
          </div>
        </div>

        <div
          onMouseLeave={() => setHoveredMemoryIdx(null)}
          className="sp-filmstrip-track flex min-h-[296px] items-center justify-center gap-3 sm:gap-4"
        >
          {galleryPool.slice(0, 6).map((img, i) => {
            const defaultFeaturedIdx = galleryPool.length <= 3 ? 1 : 3;
            const activeMemoryIdx = hoveredMemoryIdx ?? defaultFeaturedIdx;
            const isFeatured = i === activeMemoryIdx;
            return (
              <motion.button
                key={`${img.url}-${i}`}
                type="button"
                onMouseEnter={() => setHoveredMemoryIdx(i)}
                onFocus={() => setHoveredMemoryIdx(i)}
                whileTap={{ scale: 0.97 }}
                onClick={() => openPortraitByUrl(img.url)}
                className={`shrink-0 overflow-hidden rounded-2xl transition-all duration-500 ease-out ${
                  isFeatured
                    ? "h-64 w-48 shadow-2xl ring-2 ring-[#1F1D1B]/10 sm:h-72 sm:w-52"
                    : "h-28 w-24 opacity-80 shadow-md hover:opacity-100 sm:h-32 sm:w-32"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(img.url, 700)}
                  alt={`Memory ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out"
                />
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 5. EDITORIAL CEREMONIES LIST + SCROLL-DRAWN TIMELINE */}
      {data.events.length > 0 && (
        <section
          id="sp-ceremonies"
          className="sp-reveal mx-auto max-w-6xl px-5 py-16 sm:px-8 print-avoid-break"
        >
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="inline-block rounded-md border border-[#1F1D1B]/15 bg-white px-3 py-1 text-xs font-semibold text-[#6A6760]">
                {eventYear}
              </span>
            </div>

            <div className="md:col-span-9">
              <h2 className="font-display text-3xl font-normal sm:text-4xl">
                Our Ceremonies &amp; Celebrations
              </h2>

              <div className="mt-6 overflow-hidden rounded-2xl shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(
                    galleryPool[0]?.url || "/images/wedding/royal-mandap-bg.jpg",
                    1200
                  )}
                  alt="Wedding Ceremonies"
                  className="h-56 w-full object-cover sm:h-64"
                />
              </div>

              <div className="mt-8 divide-y divide-[#1F1D1B]/15 border-y border-[#1F1D1B]/15">
                {data.events.map((ev, idx) => (
                  <motion.div
                    key={`${ev.title}-${idx}`}
                    whileHover={{ x: 6 }}
                    className="flex flex-wrap items-center justify-between gap-2 py-4"
                  >
                    <h3 className="font-display text-2xl font-normal text-[#1F1D1B]">
                      {ev.title}
                    </h3>
                    <span className="text-xs text-[#6A6760]">
                      {ev.date} • {ev.time} • {ev.venue}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14">
            <GoldenTimeline
              events={data.events}
              accentTextClass="text-[#1F1D1B]"
              lineColorClass="bg-gradient-to-b from-[#8E9887] via-[#1F1D1B] to-[#8E9887]"
              cardClass="border border-[#1F1D1B]/15 bg-white text-[#1F1D1B]"
              nodeClass="border-[#F7F6F3] bg-[#1F1D1B] shadow-[0_0_12px_rgba(31,29,27,0.45)]"
              iconClass="text-[#8E9887]"
            />
          </div>
        </section>
      )}

      {/* 6. FLOATING 4-CORNER POLAROID COLLAGE CTA */}
      <section className="sp-corner-stage sp-reveal mx-auto max-w-5xl px-5 py-20 sm:px-8 print-avoid-break">
        <div className="relative flex min-h-[380px] items-center justify-center rounded-3xl bg-[#EAECEF] px-6 py-16 text-center shadow-inner">
          {/* 4 Corner Floating Polaroids */}
          {[
            { pos: "-left-4 -top-6 -rotate-6 sp-corner-up", idx: 0 },
            { pos: "-right-4 -top-8 rotate-6 sp-corner-up", idx: 1 },
            { pos: "-bottom-6 left-4 rotate-3 sp-corner-down", idx: 2 },
            { pos: "-bottom-8 -right-4 -rotate-6 sp-corner-down", idx: 3 },
          ].map((c) => {
            const img = galleryPool[c.idx % galleryPool.length];
            return (
              <motion.button
                key={c.idx}
                type="button"
                whileHover={{ scale: 1.08, rotate: 0 }}
                onClick={() => openPortraitByUrl(img.url)}
                className={`hidden w-32 rounded-md bg-white p-2 pb-4 shadow-xl sm:block absolute ${c.pos}`}
              >
                <div className="aspect-square overflow-hidden rounded-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(img.url, 500)}
                    alt={`Collage ${c.idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.button>
            );
          })}

          <div className="relative z-10 max-w-sm">
            <h2 className="font-display text-3xl font-normal leading-tight text-[#1F1D1B] sm:text-4xl">
              Capture Your Love, Cherish Your Moments
            </h2>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                scrollToSection(data.rsvpEnabled ? "sp-rsvp" : "sp-venue")
              }
              className="no-print mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F1D1B] px-6 py-2.5 text-xs font-semibold text-white shadow-md"
            >
              Join Our Celebration
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* 7. VENUE + LIVE GOOGLE MAP & FAMILY CONTACTS */}
      {data.sectionSettings?.showVenue !== false && (
        <section
          id="sp-venue"
          className="sp-reveal mx-auto max-w-6xl px-5 py-12 sm:px-8 print-avoid-break"
        >
          <h2 className="mb-6 font-display text-3xl font-normal sm:text-4xl">
            Venue &amp; Directions
          </h2>
          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-3xl border border-[#1F1D1B]/10 bg-white p-7 shadow-sm lg:col-span-5">
              <div>
                <h3 className="font-display text-3xl font-medium">
                  {data.venue.name}
                </h3>
                <p className="mt-2 text-sm text-[#6A6760]">
                  {data.venue.address}
                </p>
                {data.venue.city && (
                  <p className="mt-1 text-sm font-semibold">{data.venue.city}</p>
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
                className="no-print mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#1F1D1B] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <Compass className="h-4 w-4" />
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#1F1D1B]/10 bg-white p-2 shadow-sm lg:col-span-7">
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
        <section
          id="sp-contacts"
          className="sp-reveal mx-auto max-w-6xl px-5 py-10 sm:px-8 print-avoid-break"
        >
          <h2 className="mb-6 font-display text-3xl font-normal">
            Family Contacts
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.contacts.map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                className="flex items-center justify-between rounded-2xl border border-[#1F1D1B]/10 bg-white p-4 shadow-sm"
              >
                <div>
                  <p className="text-sm font-bold">{c.name}</p>
                  <p className="text-xs text-[#6A6760]">{c.relation}</p>
                </div>
                <div className="no-print flex gap-2">
                  <a
                    href={`tel:${c.phone}`}
                    className="rounded-full bg-[#1F1D1B] p-2 text-white"
                    aria-label={`Call ${c.name}`}
                  >
                    <Phone className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#68795E] p-2 text-white"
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

      {data.rsvpEnabled && (
        <section
          id="sp-rsvp"
          className="sp-reveal no-print mx-auto max-w-4xl px-5 py-12 sm:px-8"
        >
          <RsvpSection
            slug={data.slug}
            isPreview={isPreview}
            cardClass="border border-[#1F1D1B]/15 bg-white text-[#1F1D1B] rounded-3xl"
            buttonClass="bg-[#1F1D1B] text-white"
          />
        </section>
      )}

      {data.galleryImages.length > 0 && (
        <section className="sp-reveal mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-normal">
            Photo Gallery
          </h2>
          <GalleryLightbox images={data.galleryImages.slice(0, 6)} polaroid />
        </section>
      )}

      {/* 8. DARK OBSIDIAN EDITORIAL FOOTER */}
      <footer className="mt-12 bg-[#1B1917] px-5 pb-24 pt-12 text-[#F7F6F3] sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/15 pb-8">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-white/60">
                {data.title} • {formatEventDate(data.mainEventDate)}
              </p>
              <div className="mt-2 flex items-center gap-3">
                <p className="font-display text-3xl font-normal uppercase sm:text-4xl">
                  LET&apos;S CELEBRATE TOGETHER
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-white/75">
              <MapPin className="h-4 w-4 text-[#B6BDB1]" />
              <span>
                {data.venue.name}, {data.venue.city}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/60">
            <span>{primaryNames}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="no-print inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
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
