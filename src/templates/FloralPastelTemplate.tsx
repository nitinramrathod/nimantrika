"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  Sun,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import type { InvitationData } from "@/types/invitation";
import { formatEventDate, formatPhoneForWhatsApp, getOptimizedImageUrl } from "@/lib/utils";
import { CountdownTimer } from "@/components/invite/CountdownTimer";
import { GalleryLightbox } from "@/components/invite/GalleryLightbox";
import { RsvpSection } from "@/components/invite/RsvpSection";
import { FloatingShareBar } from "@/components/invite/FloatingShareBar";
import { ThreeDParticleCanvas } from "@/components/invite/ThreeDParticleCanvas";
import { ThreeDStage, ThreeDStageNav } from "@/components/invite/ThreeDWorldStage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TemplateProps {
  data: InvitationData;
  isPreview?: boolean;
}

export function FloralPastelTemplate({ data, isPreview = false }: TemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const primaryNames =
    data.partnerOneName && data.partnerTwoName
      ? `${data.partnerOneName} & ${data.partnerTwoName}`
      : data.hostNames || data.title;

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".fp-hero", {
        z: -200,
        scale: 0.86,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.to(".fp-sway", {
        rotation: 6,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-hidden bg-[#FFF9F5] text-[#3B2A26] dark:bg-[#131A16] dark:text-[#F4EFE9]"
    >
      <ThreeDParticleCanvas
        color="rgba(194, 109, 91, 0.55)"
        secondaryColor="rgba(244, 185, 66, 0.65)"
      />
      <ThreeDStageNav accentClass="bg-[#C26D5B]" isPreview={isPreview} />

      <svg
        viewBox="0 0 200 200"
        className="fp-sway pointer-events-none fixed -left-10 -top-10 z-0 h-56 w-56 text-[#6C8B74]/25"
        fill="none"
      >
        <path
          d="M20 180 C40 120, 80 60, 160 30"
          stroke="currentColor"
          strokeWidth="3"
        />
        <ellipse cx="75" cy="95" rx="22" ry="10" transform="rotate(-30 75 95)" fill="currentColor" />
        <ellipse cx="115" cy="60" rx="20" ry="9" transform="rotate(-15 115 60)" fill="currentColor" />
        <circle cx="155" cy="35" r="14" fill="#F4B942" opacity="0.55" />
      </svg>

      {/* STAGE 1: OCCASION */}
      <section
        id="stage-occasion"
        style={{ perspective: "1200px" }}
        className="relative z-10 flex min-h-[90vh] flex-col items-center justify-center px-4 py-16 text-center"
      >
        <div className="max-w-2xl">
          <span className="fp-hero inline-flex items-center gap-1.5 rounded-full bg-[#F4B942]/20 px-4 py-1.5 text-xs font-bold tracking-widest text-[#B86A14] uppercase dark:text-amber-300">
            <Sun className="h-3.5 w-3.5" />
            {data.category} Celebration
          </span>
          <h1 className="fp-hero mt-5 font-display text-5xl font-bold text-[#C26D5B] sm:text-7xl dark:text-[#F3B6A6]">
            {data.title}
          </h1>
          <p className="fp-hero mt-4 text-sm font-semibold tracking-widest uppercase opacity-80">
            {formatEventDate(data.mainEventDate)} • {data.venue.city}
          </p>
          <div className="fp-hero mt-8">
            <CountdownTimer
              targetDate={data.mainEventDate}
              accentClass="text-[#C26D5B] dark:text-[#F3B6A6]"
              boxClass="border border-[#6C8B74]/30 bg-white/80 dark:bg-white/5 shadow-sm backdrop-blur-md"
            />
          </div>
          <div className="fp-hero mt-10 flex flex-col items-center gap-1 text-xs font-semibold tracking-widest uppercase opacity-65">
            <span>Scroll to enter 3D world</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </div>
        </div>
      </section>

      {/* STAGE 2: GROOM & BRIDE / HOST NAMES */}
      <ThreeDStage id="stage-couple">
        <div className="rounded-3xl border border-[#6C8B74]/30 bg-white/85 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12 dark:bg-[#1A241E]/85">
          <p className="text-xs font-bold tracking-[0.25em] text-[#6C8B74] uppercase">
            Celebrating With
          </p>
          <h2 className="mt-3 font-display text-5xl font-bold text-[#C26D5B] sm:text-7xl dark:text-[#F3B6A6]">
            {primaryNames}
          </h2>
          {data.hashtag && (
            <p className="mt-2 text-sm font-medium text-[#6C8B74]">
              {data.hashtag}
            </p>
          )}
          {data.hostNames && (
            <p className="mt-4 text-xs font-bold tracking-[0.22em] uppercase opacity-75">
              {data.hostNames}
            </p>
          )}
          {data.parentsInfo && (
            <p className="mt-4 font-display text-2xl leading-relaxed">
              {data.parentsInfo}
            </p>
          )}
          {data.welcomeMessage && (
            <p className="mt-3 text-sm opacity-80">{data.welcomeMessage}</p>
          )}
        </div>
      </ThreeDStage>

      {/* STAGE 3: IMAGES & FESTIVITIES */}
      <ThreeDStage id="stage-images">
        <div className="rounded-3xl border border-[#6C8B74]/30 bg-white/85 p-6 shadow-2xl backdrop-blur-md sm:p-10 dark:bg-[#1A241E]/85">
          <p className="text-center text-xs font-bold tracking-[0.25em] text-[#6C8B74] uppercase">
            Featured Portrait &amp; Festivities
          </p>
          <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
            {data.heroImage?.url && (
              <div className="mx-auto w-full max-w-xs rotate-1 rounded-2xl bg-white p-3 pb-10 shadow-xl transition-transform hover:rotate-0 dark:bg-[#233028]">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.heroImage.url, 900)}
                    alt={primaryNames}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}
            <div className="space-y-4">
              {data.events.map((ev, idx) => (
                <div
                  key={`${ev.title}-${idx}`}
                  className="rounded-2xl border border-[#6C8B74]/25 bg-[#FFF9F5]/80 p-4 dark:bg-black/25"
                >
                  <h3 className="font-display text-2xl font-bold text-[#6C8B74]">
                    {ev.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs opacity-85">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#C26D5B]" />
                      {ev.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#C26D5B]" />
                      {ev.time}
                    </span>
                  </div>
                  <p className="mt-1 text-xs opacity-75">{ev.venue}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ThreeDStage>

      {/* STAGE 4: VENUE DETAILS WITH GOOGLE MAPS */}
      <ThreeDStage id="stage-venue">
        <div className="rounded-3xl border border-[#6C8B74]/30 bg-white/85 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12 dark:bg-[#1A241E]/85">
          <MapPin className="mx-auto h-10 w-10 text-[#6C8B74]" />
          <p className="mt-3 text-xs font-bold tracking-[0.25em] text-[#6C8B74] uppercase">
            Venue &amp; Map
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold text-[#C26D5B] dark:text-[#F3B6A6]">
            {data.venue.name}
          </h2>
          <p className="mt-3 text-base opacity-85">
            {data.venue.address}, {data.venue.city}
          </p>
          {data.venue.mapUrl && (
            <a
              href={data.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#6C8B74] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
            >
              <MapPin className="h-4 w-4" />
              Open in Google Maps
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </ThreeDStage>

      {/* STAGE 5: CONTACT PERSON NAMES */}
      <ThreeDStage id="stage-contacts">
        <div className="rounded-3xl border border-[#6C8B74]/30 bg-white/85 p-8 shadow-2xl backdrop-blur-md sm:p-10 dark:bg-[#1A241E]/85">
          <p className="text-center text-xs font-bold tracking-[0.25em] text-[#6C8B74] uppercase">
            Hosts &amp; Contacts
          </p>
          <h2 className="mt-2 text-center font-display text-4xl font-bold text-[#C26D5B] dark:text-[#F3B6A6]">
            Contact Persons
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {data.contacts.map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                className="flex items-center justify-between rounded-2xl border border-[#6C8B74]/20 bg-[#FFF9F5]/80 p-4 dark:bg-black/25"
              >
                <div>
                  <p className="text-sm font-bold">{c.name}</p>
                  <p className="text-xs opacity-70">{c.relation}</p>
                  <p className="mt-1 text-xs font-mono opacity-65">{c.phone}</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`tel:${c.phone}`}
                    className="rounded-full bg-[#C26D5B]/15 p-2.5 text-[#C26D5B]"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                  <a
                    href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#6C8B74]/15 p-2.5 text-[#6C8B74]"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ThreeDStage>

      {/* STAGE 6: BEST WISHES & RSVP */}
      {data.rsvpEnabled && (
        <ThreeDStage id="stage-wishes">
          <RsvpSection
            slug={data.slug}
            isPreview={isPreview}
            cardClass="border border-[#6C8B74]/30 bg-white/90 dark:bg-[#1A241E]/90 backdrop-blur-md"
            buttonClass="bg-[#C26D5B] text-white"
          />
        </ThreeDStage>
      )}

      {/* STAGE 7 (END): PHOTO GALLERY (MAX 6 PHOTOS) */}
      {data.galleryImages && data.galleryImages.length > 0 && (
        <ThreeDStage id="stage-gallery" className="pb-28">
          <div className="rounded-3xl border border-[#6C8B74]/30 bg-white/85 p-6 shadow-2xl backdrop-blur-md sm:p-10 dark:bg-[#1A241E]/85">
            <h2 className="mb-6 text-center font-display text-4xl font-bold text-[#C26D5B] dark:text-[#F3B6A6]">
              Sunlit Photo Gallery
            </h2>
            <GalleryLightbox images={data.galleryImages.slice(0, 6)} polaroid />
          </div>
        </ThreeDStage>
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
