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

export function FestiveMinimalTemplate({
  data,
  isPreview = false,
}: TemplateProps) {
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

      gsap.from(".fm-hero", {
        z: -180,
        scale: 0.88,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-hidden bg-[#FAF8F5] text-[#1E293B] dark:bg-[#0F131A] dark:text-[#F1F5F9]"
    >
      <ThreeDParticleCanvas
        color="rgba(217, 93, 30, 0.5)"
        secondaryColor="rgba(212, 175, 55, 0.65)"
      />
      <ThreeDStageNav accentClass="bg-[#D95D1E]" isPreview={isPreview} />

      <div className="relative z-10 h-2 w-full bg-gradient-to-r from-[#D95D1E] via-[#D4AF37] to-[#1E3A5F]" />

      {/* STAGE 1: OCCASION */}
      <section
        id="stage-occasion"
        style={{ perspective: "1200px" }}
        className="relative z-10 flex min-h-[90vh] flex-col items-center justify-center px-4 py-16 text-center"
      >
        <div className="max-w-2xl">
          <span className="fm-hero inline-block rounded-full border border-[#D95D1E]/30 bg-[#D95D1E]/10 px-4 py-1 text-xs font-bold tracking-[0.25em] text-[#D95D1E] uppercase">
            {data.category} Invitation
          </span>
          <h1 className="fm-hero mt-4 font-royal text-4xl font-bold tracking-tight sm:text-6xl">
            {data.title}
          </h1>
          <p className="fm-hero mt-4 text-sm font-semibold tracking-widest uppercase opacity-75">
            {formatEventDate(data.mainEventDate)} • {data.venue.city}
          </p>
          <div className="fm-hero mt-8">
            <CountdownTimer
              targetDate={data.mainEventDate}
              accentClass="text-[#D95D1E]"
              boxClass="border-2 border-[#D95D1E]/25 bg-white/90 dark:bg-white/5 backdrop-blur-md"
            />
          </div>
          <div className="fm-hero mt-10 flex flex-col items-center gap-1 text-xs font-semibold tracking-widest uppercase opacity-60">
            <span>Scroll to enter 3D world</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </div>
        </div>
      </section>

      {/* STAGE 2: GROOM & BRIDE / HOST NAMES */}
      <ThreeDStage id="stage-couple">
        <div className="rounded-2xl border-l-4 border-[#D95D1E] bg-white/90 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12 dark:bg-[#171D26]/90">
          <p className="text-xs font-bold tracking-[0.25em] text-[#D95D1E] uppercase">
            Warmly Hosted By
          </p>
          <h2 className="mt-3 font-royal text-4xl font-bold sm:text-6xl">
            {primaryNames}
          </h2>
          {data.hashtag && (
            <p className="mt-2 text-sm font-medium text-[#1E3A5F] dark:text-amber-300">
              {data.hashtag}
            </p>
          )}
          {data.parentsInfo && (
            <p className="mt-5 font-display text-2xl font-medium leading-relaxed">
              {data.parentsInfo}
            </p>
          )}
          {data.welcomeMessage && (
            <p className="mt-3 text-sm opacity-80">{data.welcomeMessage}</p>
          )}
        </div>
      </ThreeDStage>

      {/* STAGE 3: IMAGES & SCHEDULE */}
      <ThreeDStage id="stage-images">
        <div className="rounded-2xl border border-current/15 bg-white/90 p-6 shadow-2xl backdrop-blur-md sm:p-10 dark:bg-[#171D26]/90">
          <p className="text-center text-xs font-bold tracking-[0.25em] text-[#D95D1E] uppercase">
            Featured Image &amp; Schedule
          </p>
          <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
            {data.heroImage?.url && (
              <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/40 shadow-lg">
                <div className="aspect-[16/10]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.heroImage.url, 1200)}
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
                  className="rounded-xl border border-current/15 p-4"
                >
                  <h3 className="font-royal text-base font-bold text-[#D95D1E]">
                    {ev.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs opacity-80">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#D95D1E]" />
                      {ev.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#D95D1E]" />
                      {ev.time}
                    </span>
                  </div>
                  <p className="mt-1 text-xs opacity-70">{ev.venue}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ThreeDStage>

      {/* STAGE 4: VENUE DETAILS WITH GOOGLE MAPS */}
      <ThreeDStage id="stage-venue">
        <div className="rounded-2xl border border-current/15 bg-white/90 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12 dark:bg-[#171D26]/90">
          <MapPin className="mx-auto h-10 w-10 text-[#D95D1E]" />
          <p className="mt-3 text-xs font-bold tracking-[0.25em] text-[#D95D1E] uppercase">
            Venue &amp; Directions
          </p>
          <h2 className="mt-2 font-royal text-3xl font-bold sm:text-4xl">
            {data.venue.name}
          </h2>
          <p className="mt-3 text-base opacity-80">
            {data.venue.address}, {data.venue.city}
          </p>
          {data.venue.mapUrl && (
            <a
              href={data.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1E3A5F] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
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
        <div className="rounded-2xl border border-current/15 bg-white/90 p-8 shadow-2xl backdrop-blur-md sm:p-10 dark:bg-[#171D26]/90">
          <p className="text-center text-xs font-bold tracking-[0.25em] text-[#D95D1E] uppercase">
            Contact Persons
          </p>
          <h2 className="mt-2 text-center font-royal text-3xl font-bold">
            Get In Touch
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {data.contacts.map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                className="flex items-center justify-between rounded-xl border border-current/10 p-4"
              >
                <div>
                  <p className="text-sm font-bold">{c.name}</p>
                  <p className="text-xs opacity-70">{c.relation}</p>
                  <p className="mt-1 text-xs font-mono opacity-65">{c.phone}</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`tel:${c.phone}`}
                    className="rounded-full bg-[#D95D1E]/15 p-2.5 text-[#D95D1E]"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                  <a
                    href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-emerald-500/15 p-2.5 text-emerald-600"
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
            cardClass="border border-current/15 bg-white/95 dark:bg-[#171D26]/95 backdrop-blur-md"
            buttonClass="bg-[#D95D1E] text-white"
          />
        </ThreeDStage>
      )}

      {/* STAGE 7 (END): PHOTO GALLERY (MAX 6 PHOTOS) */}
      {data.galleryImages && data.galleryImages.length > 0 && (
        <ThreeDStage id="stage-gallery" className="pb-28">
          <div className="rounded-2xl border border-current/15 bg-white/90 p-6 shadow-2xl backdrop-blur-md sm:p-10 dark:bg-[#171D26]/90">
            <h2 className="mb-6 text-center font-royal text-3xl font-bold">
              Photo Gallery
            </h2>
            <GalleryLightbox images={data.galleryImages.slice(0, 6)} />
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
