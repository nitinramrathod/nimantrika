"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Clock,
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

export function BoldContemporaryTemplate({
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

      gsap.from(".bco-headline", {
        y: 45,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power4.out",
      });

      gsap.utils.toArray<HTMLElement>(".bco-slide").forEach((el, idx) => {
        gsap.from(el, {
          x: idx % 2 === 0 ? -45 : 45,
          opacity: 0,
          duration: 0.75,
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
      className="min-h-screen w-full overflow-x-clip bg-[#F7F5F0] text-[#171717] font-sans"
    >
      <TemplateScrollProgress barClass="bg-[#E66A3B]" />

      <div className="no-print border-b-2 border-[#171717] bg-[#E8B84A] px-4 py-2.5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="text-xs font-black tracking-[0.25em] uppercase">
            EDITION // {data.title}
          </span>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-4 py-1.5 text-xs font-bold text-[#F7F5F0]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </motion.button>
        </div>
      </div>

      {/* FULL-SCREEN MAGAZINE COVER HERO */}
      <header className="mx-auto flex min-h-[86vh] max-w-6xl items-center px-4 py-12 sm:px-8 print-avoid-break">
        <div className="grid w-full items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="bco-headline inline-block bg-[#E66A3B] px-3 py-1 text-xs font-black tracking-widest text-white uppercase">
              {formatEventDate(data.mainEventDate)} • {data.venue.city}
            </span>
            <h1 className="bco-headline mt-4 text-6xl font-black uppercase leading-[0.94] tracking-tighter sm:text-8xl">
              {primaryNames}
            </h1>
            {data.hashtag && (
              <p className="bco-headline mt-3 text-sm font-black uppercase tracking-widest text-[#E66A3B]">
                {data.hashtag}
              </p>
            )}
            <div className="bco-headline mt-7 max-w-md">
              <CountdownTimer
                targetDate={data.mainEventDate}
                accentClass="text-[#E66A3B]"
                boxClass="border-2 border-[#171717] bg-white"
              />
            </div>
          </div>

          {data.heroImage?.url && (
            <div className="md:col-span-5">
              <motion.button
                type="button"
                whileHover={{ y: -6, x: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openPortraitByUrl(data.heroImage?.url)}
                className="group relative block w-full overflow-hidden border-4 border-[#171717] bg-[#E66A3B] shadow-[10px_10px_0px_#171717]"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.heroImage.url, 900)}
                    alt={primaryNames}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="no-print absolute bottom-3 right-3 bg-[#171717] p-2 text-white opacity-0 transition group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </motion.button>
            </div>
          )}
        </div>
      </header>

      {/* BLACK COLOUR-BLOCK: COUPLE & BLESSINGS */}
      <section className="bco-slide bg-[#171717] py-16 text-[#F7F5F0] print-avoid-break">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <h2 className="text-xs font-black tracking-[0.3em] text-[#E8B84A] uppercase">
            01 // THE COUPLE &amp; BLESSINGS
          </h2>
          {(data.partnerOneImage?.url || data.partnerTwoImage?.url) && (
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {data.partnerOneImage?.url && (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openPortraitByUrl(data.partnerOneImage?.url)}
                  className="flex items-center gap-4 border border-white/20 p-4 text-left transition hover:border-[#E8B84A]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerOneImage.url, 500)}
                    alt={data.partnerOneName || "Groom"}
                    className="h-24 w-24 object-cover border-2 border-[#E8B84A]"
                  />
                  <div>
                    <span className="text-[10px] font-bold text-[#E8B84A] uppercase">
                      Groom
                    </span>
                    <p className="text-2xl font-black">
                      {data.partnerOneName || "Groom"}
                    </p>
                  </div>
                </motion.button>
              )}
              {data.partnerTwoImage?.url && (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openPortraitByUrl(data.partnerTwoImage?.url)}
                  className="flex items-center gap-4 border border-white/20 p-4 text-left transition hover:border-[#E66A3B]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerTwoImage.url, 500)}
                    alt={data.partnerTwoName || "Bride"}
                    className="h-24 w-24 object-cover border-2 border-[#E66A3B]"
                  />
                  <div>
                    <span className="text-[10px] font-bold text-[#E66A3B] uppercase">
                      Bride
                    </span>
                    <p className="text-2xl font-black">
                      {data.partnerTwoName || "Bride"}
                    </p>
                  </div>
                </motion.button>
              )}
            </div>
          )}
          {data.parentsInfo && (
            <p className="mt-6 max-w-3xl text-xl font-bold leading-snug">
              {data.parentsInfo}
            </p>
          )}
          {data.welcomeMessage && (
            <p className="mt-3 max-w-3xl text-sm text-white/75">
              {data.welcomeMessage}
            </p>
          )}
        </div>
      </section>

      {/* BOLD SCROLL TIMELINE */}
      {data.events.length > 0 && (
        <section className="bco-slide mx-auto max-w-6xl px-4 py-16 sm:px-8 print-avoid-break">
          <h2 className="mb-10 text-center text-xs font-black tracking-[0.3em] text-[#E66A3B] uppercase">
            02 // CEREMONY TIMELINE
          </h2>
          <GoldenTimeline
            events={data.events}
            accentTextClass="text-[#E66A3B]"
            lineColorClass="bg-gradient-to-b from-[#E66A3B] via-[#E8B84A] to-[#171717]"
            cardClass="border-2 border-[#171717] bg-[#E6E4DF] text-[#171717] shadow-[4px_4px_0px_#171717]"
            nodeClass="border-[#171717] bg-[#E8B84A] shadow-[0_0_12px_rgba(232,184,74,0.8)]"
            iconClass="text-[#E66A3B]"
          />
        </section>
      )}

      {/* BURNT ORANGE VENUE & CONTACTS */}
      {(data.sectionSettings?.showVenue !== false || data.contacts.length > 0) && (
      <section className="bco-slide bg-[#E66A3B] py-16 text-white print-avoid-break">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 grid gap-8 md:grid-cols-2">
          {data.sectionSettings?.showVenue !== false && (
          <div>
            <h2 className="text-xs font-black tracking-[0.3em] text-[#171717] uppercase">
              03 // VENUE
            </h2>
            <h3 className="mt-2 text-3xl font-black">{data.venue.name}</h3>
            <p className="mt-1 text-sm font-medium">
              {data.venue.address}, {data.venue.city}
            </p>
            {data.venue.mapUrl && (
              <motion.a
                whileHover={{ scale: 1.05 }}
                href={data.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print mt-5 inline-flex items-center gap-1.5 bg-[#171717] px-5 py-2.5 text-xs font-black uppercase text-white"
              >
                <MapPin className="h-3.5 w-3.5" />
                Open Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            )}
          </div>
          )}

          {data.contacts.length > 0 && (
          <div>
            <h2 className="text-xs font-black tracking-[0.3em] text-[#171717] uppercase">
              04 // CONTACTS
            </h2>
            <div className="mt-4 space-y-3">
              {data.contacts.map((c, idx) => (
                <div
                  key={`${c.name}-${idx}`}
                  className="flex items-center justify-between border-2 border-[#171717] bg-[#F7F5F0] px-4 py-2.5 text-[#171717]"
                >
                  <div>
                    <p className="text-sm font-black">{c.name}</p>
                    <p className="text-xs font-semibold opacity-70">
                      {c.relation}
                    </p>
                  </div>
                  <div className="no-print flex gap-2">
                    <motion.a
                      whileHover={{ scale: 1.15 }}
                      href={`tel:${c.phone}`}
                      className="bg-[#171717] p-2 text-white"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.15 }}
                      href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#E8B84A] p-2 text-[#171717]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                    </motion.a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>
      </section>
      )}

      {data.rsvpEnabled && (
        <section className="bco-slide no-print py-14 px-4">
          <RsvpSection
            slug={data.slug}
            isPreview={isPreview}
            cardClass="border-2 border-[#171717] bg-white"
            buttonClass="bg-[#171717] text-white"
          />
        </section>
      )}

      {data.galleryImages.length > 0 && (
        <section className="bco-slide mx-auto max-w-6xl px-4 py-12 pb-28 sm:px-8">
          <h2 className="mb-6 text-xs font-black tracking-[0.3em] text-[#E66A3B] uppercase">
            05 // GALLERY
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
