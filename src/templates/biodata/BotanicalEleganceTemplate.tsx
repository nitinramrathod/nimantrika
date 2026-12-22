"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ExternalLink,
  Leaf,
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
import { GoldenTimeline } from "@/components/invite/GoldenTimeline";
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

export function BotanicalEleganceTemplate({
  data,
  isPreview = false,
}: {
  data: InvitationData;
  isPreview?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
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

      gsap.to(".be-floral-sway", {
        rotation: 8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.from(".be-hero-stagger", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".be-bloom").forEach((el) => {
        gsap.from(el, {
          y: 36,
          scale: 0.97,
          opacity: 0,
          duration: 0.85,
          ease: "power2.out",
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
      className="relative min-h-screen w-full overflow-x-clip bg-[#FFF9F0] px-4 py-8 text-[#304B3A] sm:px-8"
    >
      <TemplateScrollProgress barClass="bg-gradient-to-r from-[#304B3A] via-[#87977B] to-[#D8A9A5]" />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/wedding/botanical-floral-bg.jpg')" }}
      />

      <svg
        viewBox="0 0 220 220"
        className="be-floral-sway pointer-events-none fixed -left-12 -top-12 z-0 h-72 w-72 text-[#87977B]/30"
        fill="none"
      >
        <path d="M20 200 C50 120, 100 70, 190 30" stroke="currentColor" strokeWidth="2.5" />
        <ellipse cx="90" cy="110" rx="28" ry="12" transform="rotate(-32 90 110)" fill="currentColor" />
        <ellipse cx="140" cy="70" rx="24" ry="10" transform="rotate(-18 140 70)" fill="#D8A9A5" opacity="0.7" />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl space-y-12 pb-28">
        <div className="no-print flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8A9A5]/25 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#304B3A] uppercase">
            <Leaf className="h-3.5 w-3.5 text-[#87977B]" />
            {data.title}
          </span>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#304B3A] px-4 py-1.5 text-xs font-semibold text-[#FFF9F0]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </motion.button>
        </div>

        {/* FULL-SCREEN ORGANIC ASYMMETRIC HERO */}
        <header className="flex min-h-[78vh] items-center print-avoid-break">
          <div className="grid w-full items-center gap-8 rounded-[2.5rem] border border-[#B69A68]/35 bg-white/85 p-8 shadow-lg md:grid-cols-12 sm:p-12">
            {data.heroImage?.url && (
              <div className="be-hero-stagger md:col-span-5 flex justify-center">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openPortraitByUrl(data.heroImage?.url)}
                  className="group relative w-64 overflow-hidden rounded-[2.5rem] border-4 border-[#D8A9A5]/70 p-1.5 shadow-md"
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-[2rem]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getOptimizedImageUrl(data.heroImage.url, 900)}
                      alt={primaryNames}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="no-print absolute bottom-4 right-4 rounded-full bg-[#304B3A]/85 p-2 text-white opacity-0 transition group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </motion.button>
              </div>
            )}
            <div className={data.heroImage?.url ? "md:col-span-7" : "md:col-span-12"}>
              <p className="be-hero-stagger font-display text-sm italic text-[#B69A68]">
                {formatEventDate(data.mainEventDate)} • {data.venue.city}
              </p>
              <h1 className="be-hero-stagger mt-2 font-display text-5xl font-bold text-[#304B3A] sm:text-7xl">
                {primaryNames}
              </h1>
              {data.hashtag && (
                <p className="be-hero-stagger mt-2 text-sm font-medium text-[#87977B]">
                  {data.hashtag}
                </p>
              )}
              <div className="be-hero-stagger mt-7 max-w-md">
                <CountdownTimer
                  targetDate={data.mainEventDate}
                  accentClass="text-[#304B3A]"
                  boxClass="border border-[#D8A9A5]/50 bg-[#FFF9F0]"
                />
              </div>
            </div>
          </div>
        </header>

        {/* COUPLE SINGLE PORTRAITS & BLESSINGS */}
        <section className="be-bloom print-avoid-break rounded-[2rem] border border-[#D8A9A5]/50 bg-[#D8A9A5]/15 p-8 text-center">
          {(data.partnerOneImage?.url || data.partnerTwoImage?.url) && (
            <div className="mb-6 flex flex-wrap justify-center gap-8">
              {data.partnerOneImage?.url && (
                <motion.button
                  type="button"
                  whileHover={{ y: -5, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => openPortraitByUrl(data.partnerOneImage?.url)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerOneImage.url, 500)}
                    alt={data.partnerOneName || "Groom"}
                    className="h-28 w-28 rounded-full object-cover border-4 border-[#87977B]/60 shadow-md"
                  />
                  <p className="mt-2 font-display text-xl font-bold">
                    {data.partnerOneName || "Groom"}
                  </p>
                </motion.button>
              )}
              {data.partnerTwoImage?.url && (
                <motion.button
                  type="button"
                  whileHover={{ y: -5, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => openPortraitByUrl(data.partnerTwoImage?.url)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerTwoImage.url, 500)}
                    alt={data.partnerTwoName || "Bride"}
                    className="h-28 w-28 rounded-full object-cover border-4 border-[#D8A9A5]/80 shadow-md"
                  />
                  <p className="mt-2 font-display text-xl font-bold">
                    {data.partnerTwoName || "Bride"}
                  </p>
                </motion.button>
              )}
            </div>
          )}
          {data.parentsInfo && (
            <p className="font-display text-xl italic leading-relaxed">
              {data.parentsInfo}
            </p>
          )}
          {data.welcomeMessage && (
            <p className="mt-2 text-sm opacity-80">{data.welcomeMessage}</p>
          )}
        </section>

        {/* BOTANICAL TIMELINE */}
        {data.events.length > 0 && (
          <section className="be-bloom print-avoid-break rounded-[2rem] border border-[#87977B]/30 bg-white/80 p-8">
            <h2 className="mb-8 text-center font-display text-3xl font-bold text-[#304B3A]">
              Wedding Festivities
            </h2>
            <GoldenTimeline
              events={data.events}
              accentTextClass="text-[#B69A68]"
              lineColorClass="bg-gradient-to-b from-[#87977B] via-[#D8A9A5] to-[#304B3A]"
              cardClass="border border-[#87977B]/35 bg-[#FFF9F0] text-[#304B3A]"
              nodeClass="border-[#FFF9F0] bg-[#D8A9A5] shadow-[0_0_12px_rgba(216,169,165,0.85)]"
              iconClass="text-[#87977B]"
            />
          </section>
        )}

        {/* VENUE & CONTACTS */}
        {(data.sectionSettings?.showVenue !== false || data.contacts.length > 0) && (
        <div className="be-bloom print-avoid-break grid gap-6 md:grid-cols-2">
          {data.sectionSettings?.showVenue !== false && (
          <motion.section
            whileHover={{ y: -4 }}
            className="rounded-[2rem] border border-[#87977B]/30 bg-white/80 p-7"
          >
            <h2 className="font-display text-2xl font-bold">Venue</h2>
            <p className="mt-2 font-semibold">{data.venue.name}</p>
            <p className="text-sm opacity-80">
              {data.venue.address}, {data.venue.city}
            </p>
            {data.venue.mapUrl && (
              <motion.a
                whileHover={{ scale: 1.04 }}
                href={data.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#87977B] px-5 py-2 text-xs font-bold text-white"
              >
                <MapPin className="h-3.5 w-3.5" />
                Google Maps
                <ExternalLink className="h-3 w-3" />
              </motion.a>
            )}
          </motion.section>
          )}

          {data.contacts.length > 0 && (
          <motion.section
            whileHover={{ y: -4 }}
            className="rounded-[2rem] bg-[#304B3A] p-7 text-[#FFF9F0]"
          >
            <h2 className="font-display text-2xl font-bold">Contacts</h2>
            <div className="mt-4 space-y-2.5">
              {data.contacts.map((c, idx) => (
                <div
                  key={`${c.name}-${idx}`}
                  className="flex items-center justify-between rounded-xl border border-white/15 px-4 py-2"
                >
                  <div>
                    <p className="text-sm font-bold">{c.name}</p>
                    <p className="text-xs text-[#D8A9A5]">{c.relation}</p>
                  </div>
                  <div className="no-print flex gap-2">
                    <motion.a
                      whileHover={{ scale: 1.15 }}
                      href={`tel:${c.phone}`}
                      className="rounded-full bg-[#FFF9F0] p-2 text-[#304B3A]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.15 }}
                      href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#D8A9A5] p-2 text-[#304B3A]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                    </motion.a>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
          )}
        </div>
        )}

        {data.rsvpEnabled && (
          <section className="be-bloom no-print">
            <RsvpSection
              slug={data.slug}
              isPreview={isPreview}
              cardClass="border border-[#87977B]/35 bg-white/85"
              buttonClass="bg-[#304B3A] text-[#FFF9F0]"
            />
          </section>
        )}

        {data.galleryImages.length > 0 && (
          <section className="be-bloom">
            <h2 className="mb-5 text-center font-display text-3xl font-bold">
              Botanical Gallery
            </h2>
            <GalleryLightbox images={data.galleryImages.slice(0, 6)} polaroid />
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
