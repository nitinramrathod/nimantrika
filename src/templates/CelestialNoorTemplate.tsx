"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  Sparkles,
  ExternalLink,
  DoorOpen,
} from "lucide-react";
import type { InvitationData } from "@/types/invitation";
import {
  formatEventDate,
  formatPhoneForWhatsApp,
  getOptimizedImageUrl,
} from "@/lib/utils";
import { CountdownTimer } from "@/components/invite/CountdownTimer";
import { GalleryLightbox } from "@/components/invite/GalleryLightbox";
import { RsvpSection } from "@/components/invite/RsvpSection";
import { FloatingShareBar } from "@/components/invite/FloatingShareBar";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TemplateProps {
  data: InvitationData;
  isPreview?: boolean;
}

function PeacockMotifSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="110" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" opacity="0.45" />
      <circle cx="120" cy="120" r="82" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 20 C132 50, 132 76, 120 96 C108 76, 108 50, 120 20 Z"
            stroke="currentColor"
            strokeWidth="1.1"
            opacity="0.5"
          />
          <circle cx="120" cy="48" r="5" stroke="currentColor" strokeWidth="1" opacity="0.7" />
        </g>
      ))}
      <circle cx="120" cy="120" r="16" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function CelestialNoorTemplate({
  data,
  isPreview = false,
}: TemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const [doorsOpen, setDoorsOpen] = useState(isPreview);
  const [opening, setOpening] = useState(false);

  const primaryNames =
    data.partnerOneName && data.partnerTwoName
      ? `${data.partnerOneName} & ${data.partnerTwoName}`
      : data.hostNames || data.title;

  const handleOpenDoors = () => {
    if (opening) return;
    setOpening(true);
    const tl = gsap.timeline({
      onComplete: () => setDoorsOpen(true),
    });
    tl.to(leftDoorRef.current, {
      rotateY: -108,
      opacity: 0,
      duration: 1.05,
      ease: "power3.inOut",
    }).to(
      rightDoorRef.current,
      {
        rotateY: 108,
        opacity: 0,
        duration: 1.05,
        ease: "power3.inOut",
      },
      "<"
    );
  };

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.to(".cn-peacock-spin", {
        rotation: 360,
        duration: 90,
        repeat: -1,
        ease: "none",
      });

      if (doorsOpen) {
        gsap.from(".cn-hero-item", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
        });

        gsap.fromTo(
          ".cn-mirror-frame",
          { clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)" },
          {
            clipPath:
              "polygon(18% 0%, 82% 0%, 100% 18%, 100% 82%, 82% 100%, 18% 100%, 0% 82%, 0% 18%)",
            duration: 1.15,
            ease: "power3.out",
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".cn-slide-left").forEach((el) => {
        gsap.from(el, {
          x: -50,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".cn-slide-right").forEach((el) => {
        gsap.from(el, {
          x: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".cn-reveal-up").forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef, dependencies: [doorsOpen] }
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-clip bg-[#FBF9F6] text-[#0D2C34] dark:bg-[#051217] dark:text-[#F4EDE8]"
    >
      {/* 3D JALI PALACE DOORS OPENING OVERLAY */}
      {!doorsOpen && (
        <div
          style={{ perspective: "1600px" }}
          className="fixed inset-0 z-50 flex overflow-hidden bg-[#051217]"
        >
          <div
            ref={leftDoorRef}
            style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
            className="flex h-full w-1/2 flex-col items-end justify-center border-r border-[#E09F98]/40 bg-gradient-to-br from-[#0A4F5C] via-[#072B33] to-[#04161B] pr-4 text-right"
          >
            <PeacockMotifSvg className="h-44 w-44 text-[#E09F98]/25" />
          </div>
          <div
            ref={rightDoorRef}
            style={{ transformOrigin: "right center", transformStyle: "preserve-3d" }}
            className="flex h-full w-1/2 flex-col items-start justify-center border-l border-[#E09F98]/40 bg-gradient-to-bl from-[#0A4F5C] via-[#072B33] to-[#04161B] pl-4 text-left"
          >
            <PeacockMotifSvg className="h-44 w-44 text-[#E09F98]/25" />
          </div>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
            <span className="text-xs font-semibold tracking-[0.35em] text-[#E09F98] uppercase">
              Celestial Noor • {data.title}
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold text-[#F3D59B] sm:text-6xl">
              {primaryNames}
            </h2>
            <button
              type="button"
              onClick={handleOpenDoors}
              className="pointer-events-auto mt-8 inline-flex items-center gap-2 rounded-full border border-[#E09F98]/60 bg-gradient-to-r from-[#0A4F5C] to-[#B76E79] px-8 py-3.5 text-sm font-bold text-white shadow-2xl transition hover:scale-105"
            >
              <DoorOpen className="h-4 w-4" />
              Open Palace Doors
            </button>
          </div>
        </div>
      )}

      {/* Ambient Rose-Gold & Peacock Teal Blobs */}
      <div className="pointer-events-none fixed -left-32 top-16 h-96 w-96 rounded-full bg-[#B76E79]/15 blur-[110px]" />
      <div className="pointer-events-none fixed -right-32 bottom-16 h-96 w-96 rounded-full bg-[#0A4F5C]/20 blur-[110px]" />

      {/* ASYMMETRIC MAGAZINE SPLIT HERO */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 lg:pt-20">
        <PeacockMotifSvg className="cn-peacock-spin pointer-events-none absolute -right-20 -top-12 h-80 w-80 text-[#B76E79]/20" />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="cn-hero-item inline-flex items-center gap-1.5 rounded-full border border-[#B76E79]/40 bg-[#F4E6E8] px-4 py-1.5 text-xs font-bold tracking-[0.25em] text-[#0A4F5C] uppercase dark:bg-[#0B2831] dark:text-[#E09F98]">
              <Sparkles className="h-3.5 w-3.5 text-[#B76E79]" />
              {data.category} • {data.title}
            </span>

            <h1 className="cn-hero-item mt-5 font-display text-5xl font-bold leading-[1.06] text-[#0A4F5C] sm:text-7xl dark:text-[#F3D59B]">
              {primaryNames}
            </h1>

            {data.hashtag && (
              <p className="cn-hero-item mt-2 text-sm font-semibold tracking-widest text-[#B76E79] dark:text-[#E09F98]">
                {data.hashtag}
              </p>
            )}

            <p className="cn-hero-item mt-4 font-royal text-sm font-semibold tracking-[0.18em] uppercase opacity-80">
              {formatEventDate(data.mainEventDate)} • {data.venue.city}
            </p>

            <div className="cn-hero-item mt-8 max-w-md">
              <CountdownTimer
                targetDate={data.mainEventDate}
                accentClass="text-[#0A4F5C] dark:text-[#E09F98]"
                boxClass="border border-[#B76E79]/35 bg-[#F4E6E8]/80 dark:bg-[#0B2831]/80 backdrop-blur-md"
              />
            </div>
          </div>

          {/* OCTAGONAL MUGHAL MIRROR HERO FRAME */}
          <div className="lg:col-span-5">
            {data.heroImage?.url && (
              <div className="cn-mirror-frame relative mx-auto aspect-[4/5] max-w-sm overflow-hidden bg-gradient-to-br from-[#0A4F5C] to-[#B76E79] p-2 shadow-2xl">
                <div
                  className="h-full w-full overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(18% 0%, 82% 0%, 100% 18%, 100% 82%, 82% 100%, 18% 100%, 0% 82%, 0% 18%)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.heroImage.url, 1000)}
                    alt={primaryNames}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* GROOM & BRIDE SPOTLIGHT + BLESSINGS */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        {(data.partnerOneImage?.url || data.partnerTwoImage?.url) && (
          <div className="grid gap-6 sm:grid-cols-2 mb-10">
            {data.partnerOneImage?.url && (
              <motion.div
                whileHover={{ rotateY: 6, rotateX: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="cn-slide-left flex items-center gap-5 rounded-3xl border border-[#B76E79]/35 bg-white/80 p-5 shadow-lg backdrop-blur-md dark:bg-[#0B2831]/80"
              >
                <div className="h-28 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#C59B43]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerOneImage.url, 600)}
                    alt={data.partnerOneName || "Groom"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold tracking-[0.22em] text-[#B76E79] uppercase">
                    The Groom
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-bold text-[#0A4F5C] dark:text-[#F3D59B]">
                    {data.partnerOneName || "Groom"}
                  </h3>
                </div>
              </motion.div>
            )}

            {data.partnerTwoImage?.url && (
              <motion.div
                whileHover={{ rotateY: -6, rotateX: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="cn-slide-right flex items-center gap-5 rounded-3xl border border-[#B76E79]/35 bg-white/80 p-5 shadow-lg backdrop-blur-md dark:bg-[#0B2831]/80"
              >
                <div className="h-28 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#C59B43]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerTwoImage.url, 600)}
                    alt={data.partnerTwoName || "Bride"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold tracking-[0.22em] text-[#B76E79] uppercase">
                    The Bride
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-bold text-[#0A4F5C] dark:text-[#F3D59B]">
                    {data.partnerTwoName || "Bride"}
                  </h3>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {(data.parentsInfo || data.welcomeMessage) && (
          <div className="cn-reveal-up rounded-3xl border border-[#C59B43]/35 bg-gradient-to-br from-[#F4E6E8]/80 to-[#FBF9F6]/90 p-8 text-center shadow-md dark:from-[#0B2831]/90 dark:to-[#051217]/90">
            {data.hostNames && (
              <p className="font-royal text-xs font-bold tracking-[0.25em] text-[#B76E79] uppercase dark:text-[#E09F98]">
                {data.hostNames}
              </p>
            )}
            {data.parentsInfo && (
              <p className="mt-3 font-display text-2xl leading-relaxed">
                {data.parentsInfo}
              </p>
            )}
            {data.welcomeMessage && (
              <p className="mt-3 text-sm opacity-80">{data.welcomeMessage}</p>
            )}
          </div>
        )}
      </section>

      {/* ALTERNATING CEREMONY RIBBON */}
      {data.events && data.events.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.25em] text-[#B76E79] uppercase">
              Auspicious Gatherings
            </p>
            <h2 className="mt-1 font-display text-4xl font-bold text-[#0A4F5C] dark:text-[#F3D59B]">
              Wedding Celebrations
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {data.events.map((ev, idx) => (
              <div
                key={`${ev.title}-${idx}`}
                className={`${
                  idx % 2 === 0 ? "cn-slide-left" : "cn-slide-right"
                } rounded-3xl border border-[#B76E79]/30 bg-white/85 p-6 shadow-md backdrop-blur-sm dark:bg-[#0B2831]/85`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-royal text-lg font-bold text-[#0A4F5C] dark:text-[#E09F98]">
                    {ev.title}
                  </h3>
                  <span className="rounded-full bg-[#B76E79]/15 px-3 py-0.5 text-[11px] font-semibold text-[#B76E79] dark:text-[#F3D59B]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-3 space-y-1.5 text-sm opacity-85">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#B76E79]" />
                    {ev.date}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#B76E79]" />
                    {ev.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#B76E79]" />
                    {ev.venue}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VENUE & CONTACTS */}
      <section className="cn-reveal-up mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#B76E79]/30 bg-white/85 p-7 shadow-md dark:bg-[#0B2831]/85">
            <p className="text-xs font-bold tracking-[0.2em] text-[#B76E79] uppercase">
              Royal Venue
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold text-[#0A4F5C] dark:text-[#F3D59B]">
              {data.venue.name}
            </h3>
            <p className="mt-2 text-sm opacity-80">
              {data.venue.address}, {data.venue.city}
            </p>
            {data.venue.mapUrl && (
              <a
                href={data.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0A4F5C] to-[#0E6D7D] px-6 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
              >
                <MapPin className="h-3.5 w-3.5" />
                Open in Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <div className="rounded-3xl border border-[#B76E79]/30 bg-white/85 p-7 shadow-md dark:bg-[#0B2831]/85">
            <p className="text-xs font-bold tracking-[0.2em] text-[#B76E79] uppercase">
              Family Contacts
            </p>
            <div className="mt-4 space-y-3">
              {data.contacts.map((c, idx) => (
                <div
                  key={`${c.name}-${idx}`}
                  className="flex items-center justify-between rounded-2xl border border-[#B76E79]/25 px-4 py-2.5"
                >
                  <div>
                    <p className="text-sm font-bold">{c.name}</p>
                    <p className="text-xs opacity-70">{c.relation}</p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`tel:${c.phone}`}
                      className="rounded-full bg-[#0A4F5C]/15 p-2 text-[#0A4F5C] dark:text-[#E09F98]"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                    <a
                      href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-emerald-500/15 p-2 text-emerald-600 dark:text-emerald-400"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BEST WISHES & RSVP */}
      {data.rsvpEnabled && (
        <section className="cn-reveal-up px-4 py-12">
          <RsvpSection
            slug={data.slug}
            isPreview={isPreview}
            cardClass="border border-[#B76E79]/35 bg-white/90 dark:bg-[#0B2831]/90 backdrop-blur-md"
            buttonClass="bg-gradient-to-r from-[#0A4F5C] to-[#B76E79] text-white"
          />
        </section>
      )}

      {/* END PHOTO GALLERY (MAX 6 PHOTOS) */}
      {data.galleryImages && data.galleryImages.length > 0 && (
        <section className="cn-reveal-up mx-auto max-w-5xl px-4 py-12 pb-28 sm:px-6">
          <h2 className="mb-6 text-center font-display text-4xl font-bold text-[#0A4F5C] dark:text-[#F3D59B]">
            Captured Moments
          </h2>
          <GalleryLightbox images={data.galleryImages.slice(0, 6)} />
        </section>
      )}

      <FloatingShareBar
        slug={data.slug}
        title={primaryNames}
        eventDate={formatEventDate(data.mainEventDate)}
        occasionTitle={data.title}
        isPreview={isPreview}
      />
    </div>
  );
}
