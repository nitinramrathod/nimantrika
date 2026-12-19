"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Sparkles,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import type { InvitationData } from "@/types/invitation";
import { formatEventDate, formatPhoneForWhatsApp, getOptimizedImageUrl } from "@/lib/utils";
import { CountdownTimer } from "@/components/invite/CountdownTimer";
import { GalleryLightbox } from "@/components/invite/GalleryLightbox";
import { RsvpSection } from "@/components/invite/RsvpSection";
import { FloatingShareBar } from "@/components/invite/FloatingShareBar";
import { ThreeJSGoldScene } from "@/components/invite/ThreeJSGoldScene";
import { ThreeDStage, ThreeDStageNav } from "@/components/invite/ThreeDWorldStage";
import { ScratchRevealDate } from "@/components/invite/ScratchRevealDate";
import { GoldenTimeline } from "@/components/invite/GoldenTimeline";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TemplateProps {
  data: InvitationData;
  isPreview?: boolean;
}

export function ModernVelvetTemplate({ data, isPreview = false }: TemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(isPreview);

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

      if (entered) {
        gsap.from(".mv-hero", {
          z: -200,
          scale: 0.85,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
        });
      }
    },
    { scope: containerRef, dependencies: [entered] }
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#16070D] via-[#260914] to-[#0C1411] text-[#FAF3E6]"
    >
      <ThreeJSGoldScene
        primaryColor="rgba(229, 193, 120, 0.85)"
        secondaryColor="rgba(31, 138, 104, 0.7)"
      />
      <ThreeDStageNav accentClass="bg-[#E5C178]" isPreview={isPreview} />

      {!entered && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0E0509]/95 p-6 text-center backdrop-blur-xl">
          <div className="max-w-md rounded-3xl border border-[#E5C178]/30 bg-white/5 p-8 backdrop-blur-md">
            <p className="text-xs font-semibold tracking-[0.35em] text-[#E5C178] uppercase">
              You Are Invited
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
              {primaryNames}
            </h2>
            <p className="mt-2 text-xs tracking-widest text-amber-100/70 uppercase">
              {data.title}
            </p>
            <button
              type="button"
              onClick={() => setEntered(true)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#E5C178] px-8 py-3 text-sm font-bold text-[#1A080F] shadow-xl transition hover:scale-105"
            >
              <Sparkles className="h-4 w-4" />
              Enter 3D Soirée
            </button>
          </div>
        </div>
      )}

      {/* STAGE 1: OCCASION */}
      <section
        id="stage-occasion"
        style={{ perspective: "1200px" }}
        className="relative z-10 flex min-h-[90vh] flex-col items-center justify-center px-4 py-16 text-center"
      >
        <div className="max-w-2xl">
          <span className="mv-hero inline-block rounded-full border border-[#E5C178]/40 bg-white/5 px-4 py-1 text-xs font-semibold tracking-[0.3em] text-[#E5C178] uppercase">
            {data.category} Soirée
          </span>
          <h1 className="mv-hero mt-5 font-display text-5xl font-bold text-white sm:text-7xl">
            {data.title}
          </h1>
          <p className="mv-hero mt-4 font-royal text-sm tracking-[0.2em] text-amber-100/80 uppercase">
            {formatEventDate(data.mainEventDate)} • {data.venue.city}
          </p>
          <div className="mv-hero mt-8">
            <CountdownTimer
              targetDate={data.mainEventDate}
              accentClass="text-[#E5C178]"
              boxClass="border border-[#E5C178]/30 bg-white/5 backdrop-blur-md"
              labelClass="text-amber-100/60"
            />
          </div>
          <div className="mv-hero mt-10 flex flex-col items-center gap-1 text-xs font-semibold tracking-widest text-[#E5C178]/70 uppercase">
            <span>Scroll to enter 3D world</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </div>
        </div>
      </section>

      {/* STAGE 2: SCRATCH DATE + GROOM & BRIDE / HOST NAMES */}
      <ThreeDStage id="stage-couple">
        <div className="space-y-8 rounded-3xl border border-[#E5C178]/30 bg-white/5 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12">
          <ScratchRevealDate dateIso={data.mainEventDate} />
          <div className="mx-auto h-px w-32 bg-gradient-to-r from-transparent via-[#E5C178] to-transparent" />
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-[#E5C178] uppercase">
              Together Forever
            </p>
            <h2 className="mt-3 font-display text-5xl font-bold text-white sm:text-7xl">
              {primaryNames}
            </h2>
            {data.hashtag && (
              <p className="mt-2 text-sm tracking-widest text-[#E5C178]/85">
                {data.hashtag}
              </p>
            )}
            {data.hostNames && (
              <p className="mt-5 text-xs font-semibold tracking-[0.25em] text-amber-100/75 uppercase">
                {data.hostNames}
              </p>
            )}
            {data.parentsInfo && (
              <p className="mt-4 font-display text-2xl leading-relaxed text-white">
                {data.parentsInfo}
              </p>
            )}
            {data.welcomeMessage && (
              <p className="mt-4 text-sm leading-relaxed text-amber-100/75">
                {data.welcomeMessage}
              </p>
            )}
          </div>
        </div>
      </ThreeDStage>

      {/* STAGE 3: IMAGES & GOLDEN TIMELINE */}
      <ThreeDStage id="stage-images">
        <div className="rounded-3xl border border-[#E5C178]/30 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
          <p className="text-center font-display text-3xl italic text-[#E5C178]">
            Evening Timeline
          </p>
          {data.heroImage?.url && (
            <div className="mx-auto mt-6 max-w-md overflow-hidden rounded-2xl border border-[#E5C178]/35 bg-white/5 p-1.5">
              <div className="aspect-[16/10] overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(data.heroImage.url, 1000)}
                  alt={primaryNames}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}
          <div className="mt-8">
            <GoldenTimeline
              events={data.events}
              accentTextClass="text-[#E5C178]"
              cardClass="border border-[#E5C178]/25 bg-black/30 text-white"
            />
          </div>
        </div>
      </ThreeDStage>

      {/* STAGE 4: VENUE DETAILS WITH GOOGLE MAPS */}
      <ThreeDStage id="stage-venue">
        <div className="rounded-3xl border border-[#E5C178]/30 bg-white/5 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12">
          <MapPin className="mx-auto h-10 w-10 text-[#E5C178]" />
          <p className="mt-3 text-xs font-semibold tracking-[0.25em] text-[#E5C178] uppercase">
            Destination
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold text-white">
            {data.venue.name}
          </h2>
          <p className="mt-3 text-base text-amber-100/80">
            {data.venue.address}, {data.venue.city}
          </p>
          {data.venue.mapUrl && (
            <a
              href={data.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E5C178] px-7 py-3.5 text-sm font-bold text-[#1A080F] shadow-xl transition hover:scale-105"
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
        <div className="rounded-3xl border border-[#E5C178]/30 bg-white/5 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
          <p className="text-center text-xs font-semibold tracking-[0.25em] text-[#E5C178] uppercase">
            Concierge &amp; Hosts
          </p>
          <h2 className="mt-2 text-center font-display text-4xl font-bold text-white">
            Contact Persons
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {data.contacts.map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                className="flex items-center justify-between rounded-2xl border border-white/15 bg-black/25 p-4"
              >
                <div>
                  <p className="font-royal text-base font-bold">{c.name}</p>
                  <p className="text-xs text-amber-100/65">{c.relation}</p>
                  <p className="mt-1 text-xs font-mono text-amber-100/60">
                    {c.phone}
                  </p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`tel:${c.phone}`}
                    className="rounded-full bg-white/10 p-2.5 text-[#E5C178]"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                  <a
                    href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-emerald-500/20 p-2.5 text-emerald-300"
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
            cardClass="border border-[#E5C178]/30 bg-white/5 backdrop-blur-xl text-white"
            buttonClass="bg-[#E5C178] text-[#1A080F]"
          />
        </ThreeDStage>
      )}

      {/* STAGE 7 (END): PHOTO GALLERY (MAX 6 PHOTOS) */}
      {data.galleryImages && data.galleryImages.length > 0 && (
        <ThreeDStage id="stage-gallery" className="pb-28">
          <div className="rounded-3xl border border-[#E5C178]/30 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
            <h2 className="mb-6 text-center font-display text-4xl font-bold text-[#E5C178]">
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
