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

export function ModernMinimalTemplate({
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

      gsap.from(".mm-type", {
        x: -36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".mm-block").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.7,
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
      className="min-h-screen w-full bg-[#FFFFFF] text-[#222222] font-sans"
    >
      <TemplateScrollProgress barClass="bg-[#315EFB]" />

      <nav className="no-print sticky top-0 z-30 border-b border-[#F3F3F3] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <div className="flex items-center gap-5 text-xs font-semibold tracking-wider uppercase">
            <a href="#mm-couple" className="transition hover:text-[#315EFB]">
              Couple
            </a>
            <a href="#mm-events" className="transition hover:text-[#315EFB]">
              Schedule
            </a>
            <a href="#mm-venue" className="transition hover:text-[#315EFB]">
              Venue
            </a>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#315EFB] px-4 py-1.5 text-xs font-semibold text-white"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </motion.button>
        </div>
      </nav>

      {/* FULL-SCREEN SWISS EDITORIAL HERO */}
      <header className="mx-auto flex min-h-[88vh] max-w-6xl items-center px-4 py-12 sm:px-8 print-avoid-break">
        <div className="grid w-full items-center gap-10 border-b-2 border-[#222222] pb-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="mm-type inline-block bg-[#EAF0FF] px-3 py-1 text-xs font-bold tracking-[0.2em] text-[#315EFB] uppercase">
              {data.title}
            </span>
            <h1 className="mm-type mt-4 text-5xl font-bold tracking-tight text-[#222222] sm:text-7xl">
              {primaryNames}
            </h1>
            <p className="mm-type mt-4 text-sm font-semibold uppercase tracking-widest text-[#222222]/70">
              {formatEventDate(data.mainEventDate)} • {data.venue.city}
            </p>
            <div className="mm-type mt-8 max-w-md">
              <CountdownTimer
                targetDate={data.mainEventDate}
                accentClass="text-[#315EFB]"
                boxClass="border border-[#222222]/15 bg-[#F3F3F3]"
              />
            </div>
          </div>

          {data.heroImage?.url && (
            <div className="mm-type md:col-span-5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openPortraitByUrl(data.heroImage?.url)}
                className="group relative block w-full overflow-hidden bg-[#F3F3F3]"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.heroImage.url, 900)}
                    alt={primaryNames}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="no-print absolute bottom-3 right-3 rounded-full bg-[#315EFB] p-2 text-white opacity-0 transition group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </motion.button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* COUPLE & FAMILY BLESSINGS */}
        <section id="mm-couple" className="mm-block py-14 border-b border-[#F3F3F3] print-avoid-break">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <h2 className="text-xs font-bold tracking-[0.22em] text-[#315EFB] uppercase">
                01 / The Couple
              </h2>
            </div>
            <div className="md:col-span-9 space-y-6">
              {(data.partnerOneImage?.url || data.partnerTwoImage?.url) && (
                <div className="grid gap-5 sm:grid-cols-2">
                  {data.partnerOneImage?.url && (
                    <motion.button
                      type="button"
                      whileHover={{ y: -4, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openPortraitByUrl(data.partnerOneImage?.url)}
                      className="flex items-center gap-4 bg-[#F3F3F3] p-4 text-left transition hover:bg-[#EAF0FF]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getOptimizedImageUrl(data.partnerOneImage.url, 500)}
                        alt={data.partnerOneName || "Groom"}
                        className="h-20 w-20 object-cover"
                      />
                      <div>
                        <span className="text-[10px] font-bold uppercase text-[#315EFB]">
                          Groom
                        </span>
                        <p className="text-lg font-bold">
                          {data.partnerOneName || "Groom"}
                        </p>
                      </div>
                    </motion.button>
                  )}
                  {data.partnerTwoImage?.url && (
                    <motion.button
                      type="button"
                      whileHover={{ y: -4, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openPortraitByUrl(data.partnerTwoImage?.url)}
                      className="flex items-center gap-4 bg-[#F3F3F3] p-4 text-left transition hover:bg-[#EAF0FF]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getOptimizedImageUrl(data.partnerTwoImage.url, 500)}
                        alt={data.partnerTwoName || "Bride"}
                        className="h-20 w-20 object-cover"
                      />
                      <div>
                        <span className="text-[10px] font-bold uppercase text-[#315EFB]">
                          Bride
                        </span>
                        <p className="text-lg font-bold">
                          {data.partnerTwoName || "Bride"}
                        </p>
                      </div>
                    </motion.button>
                  )}
                </div>
              )}
              {data.parentsInfo && (
                <p className="text-lg font-medium leading-relaxed">
                  {data.parentsInfo}
                </p>
              )}
              {data.welcomeMessage && (
                <p className="text-sm text-[#222222]/75">{data.welcomeMessage}</p>
              )}
            </div>
          </div>
        </section>

        {/* SWISS TIMELINE EVENTS */}
        {data.events.length > 0 && (
          <section id="mm-events" className="mm-block py-14 border-b border-[#F3F3F3] print-avoid-break">
            <div className="mb-10">
              <h2 className="text-xs font-bold tracking-[0.22em] text-[#315EFB] uppercase">
                02 / Ceremony Timeline
              </h2>
            </div>
            <GoldenTimeline
              events={data.events}
              accentTextClass="text-[#315EFB]"
              lineColorClass="bg-gradient-to-b from-[#315EFB] via-[#6084FF] to-[#222222]"
              cardClass="border border-[#222222]/15 bg-[#F3F3F3] text-[#222222]"
              nodeClass="border-white bg-[#315EFB] shadow-[0_0_12px_rgba(49,94,251,0.7)]"
              iconClass="text-[#315EFB]"
            />
          </section>
        )}

        {/* VENUE & CONTACTS */}
        {(data.sectionSettings?.showVenue !== false || data.contacts.length > 0) && (
        <section id="mm-venue" className="mm-block py-14 border-b border-[#F3F3F3] print-avoid-break">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <h2 className="text-xs font-bold tracking-[0.22em] text-[#315EFB] uppercase">
                03 / Venue &amp; Contacts
              </h2>
            </div>
            <div className="md:col-span-9 grid gap-6 sm:grid-cols-2">
              {data.sectionSettings?.showVenue !== false && (
              <motion.div whileHover={{ y: -4 }} className="bg-[#EAF0FF] p-6">
                <h3 className="text-xl font-bold">{data.venue.name}</h3>
                <p className="mt-1 text-sm text-[#222222]/75">
                  {data.venue.address}, {data.venue.city}
                </p>
                {data.venue.mapUrl && (
                  <motion.a
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    href={data.venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print mt-4 inline-flex items-center gap-1.5 bg-[#315EFB] px-4 py-2 text-xs font-bold text-white"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </motion.a>
                )}
              </motion.div>
              )}

              {data.contacts.length > 0 && (
              <div className="space-y-3">
                {data.contacts.map((c, idx) => (
                  <motion.div
                    key={`${c.name}-${idx}`}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between bg-[#F3F3F3] p-4"
                  >
                    <div>
                      <p className="text-sm font-bold">{c.name}</p>
                      <p className="text-xs text-[#222222]/60">{c.relation}</p>
                    </div>
                    <div className="no-print flex gap-1.5">
                      <a
                        href={`tel:${c.phone}`}
                        className="bg-[#315EFB] p-2 text-white transition hover:scale-110"
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#222222] p-2 text-white transition hover:scale-110"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
              )}
            </div>
          </div>
        </section>
        )}

        {data.rsvpEnabled && (
          <section className="mm-block no-print py-12">
            <RsvpSection
              slug={data.slug}
              isPreview={isPreview}
              cardClass="border border-[#222222]/15 bg-[#F3F3F3]"
              buttonClass="bg-[#315EFB] text-white"
            />
          </section>
        )}

        {data.galleryImages.length > 0 && (
          <section className="mm-block py-8 pb-28">
            <h2 className="mb-6 text-xs font-bold tracking-[0.22em] text-[#315EFB] uppercase">
              04 / Gallery
            </h2>
            <GalleryLightbox images={data.galleryImages.slice(0, 6)} />
          </section>
        )}
      </main>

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
