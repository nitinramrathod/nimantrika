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
  Calendar,
  Compass,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Printer,
  Sparkles,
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

function TornPaperEdge({
  fillClass,
  flip = false,
}: {
  fillClass: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-12 w-full sm:h-20 ${fillClass} ${
        flip ? "rotate-180" : ""
      }`}
    >
      {/* Subtle torn-paper deckle under-layer for realistic depth */}
      <path
        fill="currentColor"
        fillOpacity="0.28"
        d="M0,48 L22,42 L39,51 L68,36 L94,45 L118,31 L142,38 L169,24 L194,35 L218,22 L248,39 L276,28 L302,44 L329,29 L356,52 L388,41 L412,62 L440,74 L468,61 L489,82 L516,66 L544,44 L568,31 L596,42 L624,26 L652,37 L681,19 L708,33 L736,21 L764,39 L792,27 L821,46 L852,32 L880,48 L912,35 L941,22 L970,38 L998,25 L1028,43 L1056,30 L1086,47 L1118,33 L1146,21 L1176,39 L1204,26 L1234,44 L1264,31 L1294,48 L1326,34 L1358,49 L1388,36 L1418,45 L1440,39 L1440,96 L0,96 Z"
      />
      {/* Main irregular hand-torn paper edge */}
      <path
        fill="currentColor"
        d="M0,54 L16,49 L34,58 L54,43 L76,50 L98,37 L122,45 L148,30 L174,40 L198,28 L226,44 L252,33 L278,49 L306,36 L332,57 L358,46 L382,66 L408,78 L434,63 L458,86 L484,70 L512,84 L538,56 L562,38 L588,48 L616,32 L644,42 L674,25 L702,38 L730,27 L758,44 L786,33 L815,51 L846,37 L874,53 L906,40 L935,28 L964,43 L992,31 L1022,48 L1050,35 L1080,52 L1112,38 L1140,27 L1170,44 L1198,32 L1228,49 L1258,36 L1288,53 L1320,39 L1352,54 L1382,41 L1412,50 L1440,44 L1440,96 L0,96 Z"
      />
    </svg>
  );
}

export function CoreMemoriesTemplate({
  data,
  isPreview = false,
}: {
  data: InvitationData;
  isPreview?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [deckIdx, setDeckIdx] = useState(0);
  const lastWheelRef = useRef(0);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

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
          { url: "/images/wedding/royal-mandap-bg.jpg", publicId: "cm-1" },
          { url: "/images/wedding/udaipur-palace-bg.jpg", publicId: "cm-2" },
          { url: "/images/wedding/sangeet-nights-bg.jpg", publicId: "cm-3" },
          { url: "/images/wedding/haldi-marigold-bg.jpg", publicId: "cm-4" },
          { url: "/images/wedding/botanical-floral-bg.jpg", publicId: "cm-5" },
        ];

  const deckCards = [
    {
      url: heroBg,
      caption: data.parentsInfo || "The beginning of our forever together.",
    },
    {
      url:
        data.partnerOneImage?.url ||
        galleryPool[0]?.url ||
        "/images/wedding/groom-royal.jpg",
      caption: `${data.partnerOneName || "Groom"} — Ready for a lifetime of joy.`,
    },
    {
      url:
        data.partnerTwoImage?.url ||
        galleryPool[1]?.url ||
        "/images/wedding/bride-royal.jpg",
      caption: `${data.partnerTwoName || "Bride"} — Counting down to the big day.`,
    },
  ];

  const activeSpotlight = galleryPool[carouselIdx % galleryPool.length];
  const prevSpotlight =
    galleryPool[(carouselIdx - 1 + galleryPool.length) % galleryPool.length];
  const nextSpotlight = galleryPool[(carouselIdx + 1) % galleryPool.length];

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

      gsap.from(".cm-hero-fade", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.to(".cm-hero-parallax", {
        y: 70,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: ".cm-hero-wrap",
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      gsap.to(".cm-banner-parallax", {
        y: -50,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".cm-banner-wrap",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      // Gentle clothesline sway
      gsap.to(".cm-clothesline-card", {
        rotation: 2.5,
        y: 4,
        duration: 2.4,
        stagger: 0.25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.utils.toArray<HTMLElement>(".cm-reveal").forEach((el) => {
        gsap.from(el, {
          y: 42,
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

  const accordionItems = [
    {
      title: "Venue Address & Directions",
      content: `${data.venue.name}, ${data.venue.address}, ${data.venue.city}`,
    },
    {
      title: "Main Wedding Date & Time",
      content: formatEventDate(data.mainEventDate),
    },
    ...(data.dressCode
      ? [{ title: "Recommended Dress Code", content: data.dressCode }]
      : []),
    ...(data.specialNote
      ? [{ title: "Special Note from Families", content: data.specialNote }]
      : []),
  ];

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full overflow-x-clip bg-[#F3EFE9] text-[#282B24]"
    >
      <TemplateScrollProgress barClass="bg-gradient-to-r from-[#0F4C6C] via-[#2F3A2B] to-[#0F4C6C]" />

      {/* 1. FULL-BLEED COASTAL TWILIGHT HERO */}
      <section className="cm-hero-wrap relative flex min-h-[88vh] w-full flex-col justify-between overflow-hidden bg-[#0E3B56] text-white print-avoid-break">
        <div
          className="cm-hero-parallax pointer-events-none absolute inset-0 bg-cover bg-center opacity-70"
          style={{
            backgroundImage: `url('${getOptimizedImageUrl(heroBg, 1600)}')`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E3B56]/75 via-[#184B68]/45 to-[#0D2736]/85" />

        {/* Minimal Top Nav */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <span className="font-display text-lg italic tracking-wide text-white">
            {data.title}
          </span>

          <nav className="no-print hidden items-center gap-6 text-xs font-medium text-white/85 md:flex">
            {[
              { id: "cm-story", label: "Story" },
              { id: "cm-experiences", label: "Festivities" },
              ...(data.events.length > 0
                ? [{ id: "cm-schedule", label: "Schedule" }]
                : []),
              ...(data.sectionSettings?.showVenue !== false
                ? [{ id: "cm-venue", label: "Venue" }]
                : []),
              ...(data.contacts.length > 0
                ? [{ id: "cm-contacts", label: "Contacts" }]
                : []),
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="transition hover:text-white"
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
            className="no-print inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </motion.button>
        </div>

        {/* Center Hero Typography & Countdown */}
        <div className="relative z-10 mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-4 pb-12 text-center">
          <p className="cm-hero-fade font-display text-xl italic text-white/90 sm:text-2xl">
            {data.hashtag || formatEventDate(data.mainEventDate)}
          </p>
          <h1 className="cm-hero-fade mt-2 font-display text-5xl font-normal leading-[1.04] tracking-tight sm:text-7xl">
            {primaryNames}
          </h1>
          <p className="cm-hero-fade mt-4 max-w-xl text-xs leading-relaxed text-white/80 sm:text-sm">
            {data.welcomeMessage ||
              "The best celebrations begin long before the big day. Join us as we celebrate love, rituals, and timeless memories."}
          </p>

          <div className="cm-hero-fade mt-7 w-full max-w-md">
            <CountdownTimer
              targetDate={data.mainEventDate}
              accentClass="text-[#D8E8EE]"
              boxClass="border border-white/25 bg-black/25 backdrop-blur-md"
            />
          </div>

          <div className="cm-hero-fade no-print mt-7 flex flex-wrap justify-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                scrollToSection(
                  data.events.length > 0 ? "cm-schedule" : "cm-venue"
                )
              }
              className="rounded-full bg-[#B9B3A9] px-6 py-2.5 text-xs font-semibold text-[#1F241D] shadow-md"
            >
              Explore Celebrations
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => scrollToSection("cm-venue")}
              className="rounded-full border border-white/35 bg-white/10 px-6 py-2.5 text-xs font-semibold text-white backdrop-blur-md"
            >
              Venue &amp; Map
            </motion.button>
          </div>
        </div>
      </section>

      {/* 2. 3D SWIPEABLE STACKED POLAROID DECK ("OUR STORY") */}
      <section
        id="cm-story"
        className="cm-reveal mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 print-avoid-break"
      >
        <h2 className="font-display text-4xl font-normal text-[#282B24] sm:text-5xl">
          Our Story &amp; First Memories
        </h2>
        <p className="no-print mt-2 text-xs font-medium tracking-wider text-[#6A6760] uppercase">
          Swipe, drag, or tap cards to flip through memories
        </p>

        <div className="relative mx-auto mt-10 flex max-w-sm flex-col items-center">
          <div
            style={{ perspective: "1200px" }}
            onWheel={(e) => {
              if (Math.abs(e.deltaX) > 22) {
                const now = Date.now();
                if (now - lastWheelRef.current < 320) return;
                lastWheelRef.current = now;
                if (e.deltaX > 0) {
                  setDeckIdx((d) => (d + 1) % deckCards.length);
                } else {
                  setDeckIdx((d) => (d - 1 + deckCards.length) % deckCards.length);
                }
              }
            }}
            className="relative h-84 w-64 touch-pan-y select-none sm:h-96 sm:w-72"
          >
            {deckCards.map((card, i) => {
              const offset = (i - deckIdx + deckCards.length) % deckCards.length;
              const isFront = offset === 0;
              const x = isFront ? 0 : offset === 1 ? 30 : -30;
              const y = offset * 10;
              const rotateY = isFront ? 0 : offset === 1 ? -14 : 14;
              const rotateZ = isFront ? 0 : offset === 1 ? 6 : -6;
              const scale = isFront ? 1 : offset === 1 ? 0.92 : 0.85;
              const opacity = isFront ? 1 : offset === 1 ? 0.9 : 0.72;
              const zIndex = deckCards.length - offset;

              return (
                <motion.div
                  key={card.url + i}
                  drag={isFront ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.45}
                  whileDrag={{ scale: 1.03, cursor: "grabbing" }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50 || info.velocity.x < -300) {
                      setDeckIdx((d) => (d + 1) % deckCards.length);
                    } else if (info.offset.x > 50 || info.velocity.x > 300) {
                      setDeckIdx(
                        (d) => (d - 1 + deckCards.length) % deckCards.length
                      );
                    }
                  }}
                  animate={{
                    x,
                    y,
                    scale,
                    rotateY,
                    rotateZ,
                    opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 22,
                  }}
                  style={{
                    zIndex,
                    transformStyle: "preserve-3d",
                  }}
                  onClick={() => {
                    if (isFront) {
                      setDeckIdx((d) => (d + 1) % deckCards.length);
                    } else {
                      setDeckIdx(i);
                    }
                  }}
                  className={`absolute inset-0 flex flex-col justify-between rounded-md bg-white p-3 pb-4 shadow-2xl ${
                    isFront ? "cursor-grab" : "cursor-pointer"
                  }`}
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getOptimizedImageUrl(card.url, 800)}
                      alt={primaryNames}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                    {isFront && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openPortraitByUrl(card.url);
                        }}
                        aria-label="Open full-screen photo"
                        className="no-print absolute right-2.5 top-2.5 rounded-full bg-white/90 p-2 text-[#282B24] shadow-md transition hover:scale-110"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-2 font-display text-xs italic text-[#4A4E44]">
                    “{card.caption}”
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="no-print mt-7 flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setDeckIdx((d) => (d - 1 + deckCards.length) % deckCards.length)
              }
              aria-label="Previous memory card"
              className="rounded-full border border-[#282B24]/20 bg-white p-2 text-[#282B24] transition hover:bg-[#2F3A2B] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-center gap-2">
              {deckCards.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setDeckIdx(i)}
                  aria-label={`View memory card ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === deckIdx
                      ? "w-7 bg-[#2F3A2B]"
                      : "w-2.5 bg-[#2F3A2B]/25 hover:bg-[#2F3A2B]/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDeckIdx((d) => (d + 1) % deckCards.length)}
              aria-label="Next memory card"
              className="rounded-full bg-[#2F3A2B] p-2 text-white transition hover:brightness-110"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. TORN-PAPER BOTANICAL OLIVE BAND */}
      <section id="cm-experiences" className="relative print-avoid-break">
        <TornPaperEdge fillClass="text-[#2E3929]" />
        <div className="relative overflow-hidden bg-[#2E3929] px-5 py-16 text-white sm:px-8 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
            style={{
              backgroundImage: "url('/images/wedding/botanical-floral-bg.jpg')",
            }}
          />

          <div className="cm-reveal relative z-10 mx-auto max-w-6xl">
            <h2 className="font-display text-4xl font-normal sm:text-5xl">
              Our Wedding Festivities
            </h2>

            <div className="mt-12 grid items-center gap-8 md:grid-cols-3">
              {/* Tilted Scrapbook Card 1 */}
              <motion.button
                type="button"
                whileHover={{ rotate: 0, y: -8, scale: 1.03 }}
                onClick={() => openPortraitByUrl(galleryPool[0]?.url)}
                className="-rotate-3 rounded-md bg-white p-3.5 pb-6 text-left text-[#282B24] shadow-2xl transition"
              >
                <div className="aspect-square overflow-hidden rounded-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(galleryPool[0]?.url || heroBg, 700)}
                    alt={data.events[0]?.title || "Haldi"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 font-display text-lg font-medium">
                  {data.events[0]?.title || "Haldi & Mehendi"}
                </p>
                <p className="text-[11px] text-[#6A6760]">
                  {data.events[0]
                    ? `${data.events[0].date} • ${data.events[0].time}`
                    : formatEventDate(data.mainEventDate)}
                </p>
              </motion.button>

              {/* Tilted Editorial White Card 2 */}
              <motion.div
                whileHover={{ rotate: 0, y: -8, scale: 1.03 }}
                className="rotate-2 rounded-md bg-white p-6 text-[#282B24] shadow-2xl transition"
              >
                <span className="inline-block rounded-full bg-[#2E3929]/10 px-3 py-1 text-[10px] font-bold tracking-widest text-[#2E3929] uppercase">
                  {data.title}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium">
                  {data.events[1]?.title || "Sangeet & Celebration"}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6A6760]">
                  {data.events[1]
                    ? `${data.events[1].date} at ${data.events[1].time} — ${data.events[1].venue}`
                    : data.parentsInfo ||
                      "Join us for an unforgettable evening of music, dance, and blessings."}
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection("cm-venue")}
                  className="no-print mt-5 w-full rounded-full bg-[#8D9685] py-2 text-xs font-semibold text-white"
                >
                  View Venue Details
                </button>
              </motion.div>

              {/* Tilted Scrapbook Card 3 */}
              <motion.button
                type="button"
                whileHover={{ rotate: 0, y: -8, scale: 1.03 }}
                onClick={() => openPortraitByUrl(galleryPool[2]?.url || heroBg)}
                className="rotate-3 rounded-md bg-white p-3.5 pb-6 text-left text-[#282B24] shadow-2xl transition"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(
                      galleryPool[2]?.url || galleryPool[1]?.url || heroBg,
                      700
                    )}
                    alt={data.events[2]?.title || "Wedding"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 font-display text-lg font-medium">
                  {data.events[2]?.title || "Grand Wedding & Reception"}
                </p>
              </motion.button>
            </div>
          </div>
        </div>
        <TornPaperEdge fillClass="text-[#2E3929]" flip />
      </section>

      {/* 4. CELEBRATIONS SPOTLIGHT CAROUSEL */}
      <section className="cm-reveal mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 print-avoid-break">
        <h2 className="font-display text-4xl font-normal text-[#282B24] sm:text-5xl">
          Celebrations That Begin With Love
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#6A6760]">
          {data.welcomeMessage ||
            "Every moment shared with family and friends becomes a cherished memory forever."}
        </p>

        <div className="mt-10 grid items-center gap-5 md:grid-cols-12">
          <button
            type="button"
            onClick={() =>
              setCarouselIdx(
                (c) => (c - 1 + galleryPool.length) % galleryPool.length
              )
            }
            className="hidden h-44 overflow-hidden rounded-2xl opacity-55 transition hover:opacity-85 md:col-span-3 md:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getOptimizedImageUrl(prevSpotlight.url, 600)}
              alt="Previous celebration"
              className="h-full w-full object-cover"
            />
          </button>

          <div className="md:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={carouselIdx}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden rounded-3xl bg-white p-3 shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => openPortraitByUrl(activeSpotlight.url)}
                  className="group relative block w-full overflow-hidden rounded-2xl"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getOptimizedImageUrl(activeSpotlight.url, 1000)}
                      alt={primaryNames}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="no-print absolute right-3 top-3 rounded-full bg-white/90 p-2 text-[#282B24] opacity-0 shadow transition group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </button>
                <div className="flex items-center justify-between px-3 py-3 text-left">
                  <div>
                    <p className="font-display text-xl font-medium">
                      {primaryNames}
                    </p>
                    <p className="text-[11px] text-[#6A6760]">
                      {data.venue.name}, {data.venue.city}
                    </p>
                  </div>
                  <Heart className="h-4 w-4 text-[#2E3929]" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() =>
              setCarouselIdx((c) => (c + 1) % galleryPool.length)
            }
            className="hidden h-44 overflow-hidden rounded-2xl opacity-55 transition hover:opacity-85 md:col-span-3 md:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getOptimizedImageUrl(nextSpotlight.url, 600)}
              alt="Next celebration"
              className="h-full w-full object-cover"
            />
          </button>
        </div>

        <div className="no-print mt-5 flex justify-center gap-2">
          <button
            type="button"
            onClick={() =>
              setCarouselIdx(
                (c) => (c - 1 + galleryPool.length) % galleryPool.length
              )
            }
            className="rounded-full border border-[#282B24]/20 bg-white p-2 text-[#282B24] hover:bg-[#2E3929] hover:text-white"
            aria-label="Previous"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setCarouselIdx((c) => (c + 1) % galleryPool.length)}
            className="rounded-full bg-[#2E3929] p-2 text-white"
            aria-label="Next"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 5. TORN-PAPER LANDSCAPE BANNER + NUMBERED SCHEDULE + SCROLL TIMELINE */}
      <section id="cm-schedule" className="relative print-avoid-break">
        <TornPaperEdge fillClass="text-[#3C4637]" />
        <div className="cm-banner-wrap relative flex h-56 items-center overflow-hidden bg-[#3C4637] text-white sm:h-72">
          <div
            className="cm-banner-parallax pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
            style={{
              backgroundImage: "url('/images/wedding/udaipur-palace-bg.jpg')",
            }}
          />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 text-right sm:px-8">
            <h2 className="font-display text-4xl font-normal sm:text-5xl">
              How We Celebrate
              <br />
              Our Union
            </h2>
          </div>
        </div>

        {data.events.length > 0 && (
          <div className="cm-reveal mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <div className="divide-y divide-[#282B24]/15 border-y border-[#282B24]/15">
              {data.events.map((ev, idx) => (
                <motion.div
                  key={`${ev.title}-${idx}`}
                  whileHover={{ x: 6 }}
                  className="grid items-center gap-2 py-5 sm:grid-cols-12"
                >
                  <div className="flex items-center gap-4 sm:col-span-6">
                    <span className="font-display text-2xl font-medium text-[#2E3929]">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-display text-2xl font-normal">
                      {ev.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#6A6760] sm:col-span-6 sm:text-right">
                    {ev.date} • {ev.time} • {ev.venue}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Sparkles,
                  title: "Sacred Rituals",
                  desc: "Traditional ceremonies blessed by elders.",
                },
                {
                  icon: Calendar,
                  title: formatEventDate(data.mainEventDate),
                  desc: `${data.venue.name}, ${data.venue.city}`,
                },
                {
                  icon: Heart,
                  title: "Heartfelt Hospitality",
                  desc: "Warm welcome & joyful festivities for every guest.",
                },
              ].map((box) => {
                const Icon = box.icon;
                return (
                  <div
                    key={box.title}
                    className="rounded-2xl border border-[#282B24]/10 bg-white p-6 text-center shadow-sm"
                  >
                    <Icon className="mx-auto h-6 w-6 text-[#2E3929]" />
                    <h4 className="mt-3 font-display text-lg font-medium">
                      {box.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#6A6760]">{box.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-14">
              <GoldenTimeline
                events={data.events}
                accentTextClass="text-[#2E3929]"
                lineColorClass="bg-gradient-to-b from-[#2E3929] via-[#8D9685] to-[#2E3929]"
                cardClass="border border-[#282B24]/15 bg-white text-[#282B24]"
                nodeClass="border-[#F3EFE9] bg-[#2E3929] shadow-[0_0_12px_rgba(46,57,41,0.5)]"
                iconClass="text-[#2E3929]"
              />
            </div>
          </div>
        )}
      </section>

      {/* 6. TORN-PAPER SAND VENUE, MAP & CONTACTS */}
      <section id="cm-venue" className="relative print-avoid-break">
        <TornPaperEdge fillClass="text-[#CEC6BC]" />
        <div className="bg-[#CEC6BC] px-5 py-16 sm:px-8">
          <div className="cm-reveal mx-auto max-w-6xl space-y-12">
            {data.sectionSettings?.showVenue !== false && (
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                  <h2 className="font-display text-4xl font-normal text-[#282B24]">
                    Venue &amp; Key Details
                  </h2>
                  <p className="text-xs leading-relaxed text-[#4E4A44]">
                    Tap any item below or launch Google Maps directly for live
                    directions.
                  </p>

                  <div className="space-y-2">
                    {accordionItems.map((item, idx) => {
                      const isOpen = openAccordion === idx;
                      return (
                        <div
                          key={item.title}
                          className="overflow-hidden rounded-xl bg-white/90 shadow-sm"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setOpenAccordion(isOpen ? null : idx)
                            }
                            className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-[#282B24]"
                          >
                            <span>{item.title}</span>
                            <Plus
                              className={`h-4 w-4 transition-transform ${
                                isOpen ? "rotate-45" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <p className="border-t border-[#282B24]/10 px-4 py-2.5 text-xs text-[#6A6760]">
                              {item.content}
                            </p>
                          )}
                        </div>
                      );
                    })}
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
                    className="no-print inline-flex items-center gap-2 rounded-full bg-[#2E3929] px-5 py-2.5 text-xs font-semibold text-white shadow-md"
                  >
                    <Compass className="h-4 w-4" />
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-lg lg:col-span-7">
                  <iframe
                    title={`Google Map for ${data.venue.name}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      [data.venue.name, data.venue.address, data.venue.city]
                        .filter(Boolean)
                        .join(", ")
                    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    className="h-full min-h-[320px] w-full rounded-2xl border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {data.contacts.length > 0 && (
              <div id="cm-contacts">
                <h3 className="mb-5 font-display text-3xl font-normal text-[#282B24]">
                  Family Contacts
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {data.contacts.map((c, idx) => (
                    <div
                      key={`${c.name}-${idx}`}
                      className="flex items-center justify-between rounded-2xl bg-white/90 p-4 shadow-sm"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#282B24]">
                          {c.name}
                        </p>
                        <p className="text-xs text-[#6A6760]">{c.relation}</p>
                      </div>
                      <div className="no-print flex gap-2">
                        <a
                          href={`tel:${c.phone}`}
                          className="rounded-full bg-[#2E3929] p-2 text-white"
                          aria-label={`Call ${c.name}`}
                        >
                          <Phone className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full bg-[#0F4C6C] p-2 text-white"
                          aria-label={`WhatsApp ${c.name}`}
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {data.rsvpEnabled && (
        <section className="cm-reveal no-print mx-auto max-w-4xl px-5 py-12 sm:px-8">
          <RsvpSection
            slug={data.slug}
            isPreview={isPreview}
            cardClass="border border-[#282B24]/15 bg-white text-[#282B24] rounded-3xl"
            buttonClass="bg-[#2E3929] text-white"
          />
        </section>
      )}

      {data.galleryImages.length > 0 && (
        <section className="cm-reveal mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-normal">
            Photo Gallery
          </h2>
          <GalleryLightbox images={data.galleryImages.slice(0, 6)} polaroid />
        </section>
      )}

      {/* 7. CLOTHESLINE POLAROIDS & DARK OLIVE FINALE FOOTER */}
      <section className="relative bg-[#2E3929] pt-10 text-white">
        {/* Hanging String + 5 Polaroids */}
        <div className="relative mx-auto max-w-6xl overflow-hidden px-4 py-8">
          <svg
            viewBox="0 0 1200 70"
            preserveAspectRatio="none"
            className="pointer-events-none mx-auto h-12 w-full text-[#8D7B68]"
          >
            <path
              d="M0,10 Q600,68 1200,10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
          <div className="-mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-7">
            {galleryPool.slice(0, 5).map((img, i) => (
              <motion.button
                key={`line-${i}`}
                type="button"
                whileHover={{ scale: 1.08, rotate: 0 }}
                onClick={() => openPortraitByUrl(img.url)}
                className={`cm-clothesline-card w-24 rounded-sm bg-white p-1.5 pb-4 shadow-2xl sm:w-28 ${
                  i % 2 === 0 ? "-rotate-3" : "rotate-3"
                }`}
              >
                <div className="aspect-square overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(img.url, 400)}
                    alt={`Clothesline ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-5 py-14 text-center">
          <p className="font-display text-lg italic text-white/80">
            Our Celebration Begins Today
          </p>
          <h2 className="mt-1 font-display text-4xl font-normal sm:text-5xl">
            {primaryNames}
          </h2>
          <p className="mt-3 text-xs text-white/70">
            {formatEventDate(data.mainEventDate)} • {data.venue.name},{" "}
            {data.venue.city}
          </p>
        </div>

        {/* Bottom Charcoal Watermark Footer */}
        <div className="bg-[#343632] px-5 pb-24 pt-10 text-white/75 sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 text-xs">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#B6BDB1]" />
              {data.venue.name}, {data.venue.city}
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="no-print inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
            >
              Scroll to the Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-6 text-center font-display text-[11vw] italic leading-none text-white/15 sm:text-8xl">
            {primaryNames}
          </p>
        </div>
      </section>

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
