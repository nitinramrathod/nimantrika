"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  ChevronDown,
  ChevronUp,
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

export function RoyalHeritageTemplate({
  data,
  isPreview = false,
}: {
  data: InvitationData;
  isPreview?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [familyExpanded, setFamilyExpanded] = useState(true);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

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

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".rh-hero", {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.to(".rh-motif-parallax", {
        y: 90,
        rotation: 25,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });

      gsap.utils.toArray<HTMLElement>(".rh-section").forEach((el) => {
        gsap.from(el, {
          y: 44,
          scale: 0.97,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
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
      className="relative min-h-screen w-full overflow-x-clip bg-[#FFF9EF] text-[#3B2924]"
    >
      <TemplateScrollProgress barClass="bg-gradient-to-r from-[#641E32] via-[#C9A45C] to-[#641E32]" />

      {/* Parallax Heritage Motifs */}
      <svg
        viewBox="0 0 300 300"
        className="rh-motif-parallax pointer-events-none fixed -right-24 top-12 z-0 h-96 w-96 text-[#C9A45C]/15"
        fill="none"
      >
        <circle cx="150" cy="150" r="130" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="150" cy="150" r="95" stroke="currentColor" strokeWidth="1" />
        <circle cx="150" cy="150" r="55" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* FULL-SCREEN HERO BAND */}
      <section className="relative z-10 flex min-h-[92vh] w-full flex-col justify-between overflow-hidden border-b-4 border-[#C9A45C] bg-gradient-to-b from-[#FFF9EF] via-[#FAF0DD] to-[#EADCC5]/55 px-4 py-8 sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url('/images/wedding/royal-heritage-bg.jpg')" }}
        />
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[#C9A45C]/40 pb-4">
          <span className="font-royal text-xs font-bold tracking-[0.28em] text-[#641E32] uppercase">
            ॥ श्री गणेशाय नमः ॥
          </span>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 rounded-full bg-[#641E32] px-4 py-2 text-xs font-semibold text-[#FFF9EF] shadow-md"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </motion.button>
        </div>

        <div className="mx-auto my-auto grid w-full max-w-6xl items-center gap-10 py-10 md:grid-cols-12 print-avoid-break">
          <div className="md:col-span-7 text-center md:text-left">
            <p className="rh-hero font-royal text-xs font-bold tracking-[0.3em] text-[#C9A45C] uppercase">
              {data.title}
            </p>
            <h1 className="rh-hero mt-3 font-display text-5xl font-bold leading-tight text-[#641E32] sm:text-7xl">
              {primaryNames}
            </h1>
            {data.hashtag && (
              <p className="rh-hero mt-2 text-sm font-semibold text-[#C9A45C]">
                {data.hashtag}
              </p>
            )}
            <p className="rh-hero mt-4 text-sm font-semibold uppercase tracking-widest text-[#3B2924]/80">
              {formatEventDate(data.mainEventDate)} • {data.venue.city}
            </p>
            <div className="rh-hero mt-8 max-w-md">
              <CountdownTimer
                targetDate={data.mainEventDate}
                accentClass="text-[#641E32]"
                boxClass="border border-[#C9A45C] bg-white/85 shadow-sm"
              />
            </div>
          </div>

          {data.heroImage?.url && (
            <div className="rh-hero md:col-span-5 flex justify-center">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openPortraitByUrl(data.heroImage?.url)}
                className="group relative w-64 overflow-hidden rounded-t-[999px] rounded-b-2xl border-4 border-[#C9A45C] bg-white p-2 shadow-2xl sm:w-72"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.heroImage.url, 900)}
                    alt={primaryNames}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="no-print absolute bottom-4 right-4 rounded-full bg-[#641E32]/85 p-2 text-[#FFF9EF] opacity-0 transition group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </motion.button>
            </div>
          )}
        </div>
        <div className="h-2" />
      </section>

      {/* FULL-BLEED MAROON BLESSINGS & COUPLE PORTRAITS */}
      <section className="rh-section relative z-10 w-full bg-[#641E32] px-4 py-16 text-[#FFF9EF] sm:px-10 print-avoid-break">
        <div className="mx-auto max-w-5xl">
          {(data.partnerOneImage?.url || data.partnerTwoImage?.url) && (
            <div className="mb-10 flex flex-wrap justify-center gap-10">
              {data.partnerOneImage?.url && (
                <motion.button
                  type="button"
                  whileHover={{ y: -6, scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openPortraitByUrl(data.partnerOneImage?.url)}
                  className="group text-center"
                >
                  <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-[#C9A45C] shadow-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getOptimizedImageUrl(data.partnerOneImage.url, 500)}
                      alt={data.partnerOneName || "Groom"}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>
                  <p className="mt-3 font-display text-2xl font-bold text-[#EADCC5]">
                    {data.partnerOneName || "Groom"}
                  </p>
                </motion.button>
              )}
              {data.partnerTwoImage?.url && (
                <motion.button
                  type="button"
                  whileHover={{ y: -6, scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openPortraitByUrl(data.partnerTwoImage?.url)}
                  className="group text-center"
                >
                  <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-[#C9A45C] shadow-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getOptimizedImageUrl(data.partnerTwoImage.url, 500)}
                      alt={data.partnerTwoName || "Bride"}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>
                  <p className="mt-3 font-display text-2xl font-bold text-[#EADCC5]">
                    {data.partnerTwoName || "Bride"}
                  </p>
                </motion.button>
              )}
            </div>
          )}

          <div className="rounded-3xl border border-[#C9A45C]/50 bg-black/20 p-7 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setFamilyExpanded((v) => !v)}
              className="flex w-full items-center justify-between text-left"
            >
              <h2 className="font-royal text-sm font-bold tracking-[0.22em] text-[#C9A45C] uppercase">
                {data.hostNames || "Family Blessings & Invitation"}
              </h2>
              <span className="no-print text-[#C9A45C]">
                {familyExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {familyExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 space-y-2 text-sm">
                    {data.parentsInfo && (
                      <p className="font-display text-2xl italic leading-relaxed text-[#FFF9EF]">
                        {data.parentsInfo}
                      </p>
                    )}
                    {data.welcomeMessage && (
                      <p className="text-[#EADCC5]/90">{data.welcomeMessage}</p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CEREMONY TIMELINE */}
      {data.events.length > 0 && (
        <section className="rh-section relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-10 print-avoid-break">
          <h2 className="mb-10 text-center font-display text-4xl font-bold text-[#641E32]">
            Wedding Ceremonies
          </h2>
          <GoldenTimeline
            events={data.events}
            accentTextClass="text-[#641E32]"
            lineColorClass="bg-gradient-to-b from-[#641E32] via-[#C9A45C] to-[#641E32]"
            cardClass="border-2 border-[#EADCC5] bg-white text-[#3B2924]"
            nodeClass="border-[#FFF9EF] bg-[#C9A45C] shadow-[0_0_12px_rgba(201,164,92,0.8)]"
            iconClass="text-[#C9A45C]"
          />
        </section>
      )}

      {/* VENUE & CONTACTS */}
      {(data.sectionSettings?.showVenue !== false || data.contacts.length > 0) && (
      <section className="rh-section relative z-10 w-full bg-[#EADCC5]/45 px-4 py-16 sm:px-10 print-avoid-break">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {data.sectionSettings?.showVenue !== false && (
          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-[#C9A45C]/60 bg-[#FFF9EF] p-7 shadow-md"
          >
            <h2 className="font-royal text-sm font-bold tracking-[0.2em] text-[#641E32] uppercase">
              Venue &amp; Directions
            </h2>
            <h3 className="mt-2 font-display text-3xl font-bold">{data.venue.name}</h3>
            <p className="mt-1 text-sm opacity-80">
              {data.venue.address}, {data.venue.city}
            </p>
            {data.venue.mapUrl && (
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href={data.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#641E32] px-6 py-2.5 text-xs font-semibold text-[#FFF9EF] shadow-md"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C9A45C]" />
                Open in Google Maps
                <ExternalLink className="h-3 w-3" />
              </motion.a>
            )}
          </motion.div>
          )}

          {data.contacts.length > 0 && (
          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-[#C9A45C]/60 bg-[#FFF9EF] p-7 shadow-md"
          >
            <h2 className="font-royal text-sm font-bold tracking-[0.2em] text-[#641E32] uppercase">
              Contact Persons
            </h2>
            <div className="mt-4 space-y-3">
              {data.contacts.map((c, idx) => (
                <div
                  key={`${c.name}-${idx}`}
                  className="flex items-center justify-between rounded-2xl border border-[#EADCC5] bg-white px-4 py-2.5"
                >
                  <div>
                    <p className="text-sm font-bold">{c.name}</p>
                    <p className="text-xs opacity-70">{c.relation}</p>
                  </div>
                  <div className="no-print flex gap-2">
                    <motion.a
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.92 }}
                      href={`tel:${c.phone}`}
                      className="rounded-full bg-[#641E32]/10 p-2 text-[#641E32]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.92 }}
                      href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-emerald-700/15 p-2 text-emerald-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                    </motion.a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          )}
        </div>
      </section>
      )}

      {data.rsvpEnabled && (
        <section className="rh-section no-print relative z-10 px-4 py-14">
          <RsvpSection
            slug={data.slug}
            isPreview={isPreview}
            cardClass="border-2 border-[#C9A45C] bg-white shadow-xl"
            buttonClass="bg-[#641E32] text-[#FFF9EF]"
          />
        </section>
      )}

      {data.galleryImages.length > 0 && (
        <section className="rh-section relative z-10 mx-auto max-w-6xl px-4 py-12 pb-28 sm:px-10">
          <h2 className="mb-8 text-center font-display text-4xl font-bold text-[#641E32]">
            Photo Gallery
          </h2>
          <GalleryLightbox images={data.galleryImages.slice(0, 6)} />
        </section>
      )}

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
