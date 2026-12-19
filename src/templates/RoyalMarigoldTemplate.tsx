"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import type { InvitationData } from "@/types/invitation";
import {
  formatEventDate,
  formatPhoneForWhatsApp,
  getOptimizedImageUrl,
} from "@/lib/utils";
import { MandalaSvg } from "@/components/shared/MandalaSvg";
import { CountdownTimer } from "@/components/invite/CountdownTimer";
import { GalleryLightbox } from "@/components/invite/GalleryLightbox";
import { RsvpSection } from "@/components/invite/RsvpSection";
import { FloatingShareBar } from "@/components/invite/FloatingShareBar";
import { ThreeJSGoldScene } from "@/components/invite/ThreeJSGoldScene";
import { WaxSealEnvelope } from "@/components/invite/WaxSealEnvelope";
import { ScratchRevealDate } from "@/components/invite/ScratchRevealDate";
import { GoldenTimeline } from "@/components/invite/GoldenTimeline";
import { ThreeDStage, ThreeDStageNav } from "@/components/invite/ThreeDWorldStage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TemplateProps {
  data: InvitationData;
  isPreview?: boolean;
}

function getInitials(data: InvitationData): string {
  if (data.partnerOneName && data.partnerTwoName) {
    return `${data.partnerOneName.charAt(0).toUpperCase()}&${data.partnerTwoName
      .charAt(0)
      .toUpperCase()}`;
  }
  return (data.hostNames || data.title || "N").slice(0, 2).toUpperCase();
}

export function RoyalMarigoldTemplate({ data, isPreview = false }: TemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [envelopeOpened, setEnvelopeOpened] = useState(isPreview);
  const [burstCount, setBurstCount] = useState(0);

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

      gsap.to(".rm-mandala", {
        rotation: 360,
        duration: 80,
        repeat: -1,
        ease: "none",
      });

      if (envelopeOpened) {
        gsap.from(".rm-hero-reveal", {
          z: -180,
          scale: 0.88,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
        });
      }
    },
    { scope: containerRef, dependencies: [envelopeOpened] }
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-hidden bg-[#FAF5EC] text-[#2D1418] dark:bg-[#140B0C] dark:text-[#F8EFE2]"
    >
      {/* Real Three.js WebGL 3D Golden Sparkle Scene */}
      <ThreeJSGoldScene burstTrigger={burstCount} />
      <ThreeDStageNav accentClass="bg-[#D4AF37]" isPreview={isPreview} />

      {/* 3D Embossed Wax-Seal Envelope Opening */}
      {!envelopeOpened && (
        <WaxSealEnvelope
          initials={getInitials(data)}
          occasionTitle={data.title}
          coupleNames={primaryNames}
          accentColor="#D4AF37"
          onOpened={() => {
            setEnvelopeOpened(true);
            setBurstCount((c) => c + 1);
          }}
        />
      )}

      {/* STAGE 1: OCCASION + ROYAL ARCH HERO */}
      <section
        id="stage-occasion"
        style={{ perspective: "1200px" }}
        className="relative z-10 flex min-h-[92vh] flex-col items-center justify-center px-4 py-14 text-center"
      >
        <MandalaSvg className="rm-mandala pointer-events-none absolute h-[520px] w-[520px] text-[#C69214]/15" />

        <div className="relative z-10 mx-auto w-full max-w-md rounded-t-[999px] rounded-b-3xl border-2 border-[#D4AF37]/55 bg-white/80 px-6 pb-10 pt-14 shadow-2xl backdrop-blur-md dark:bg-[#1C0F11]/85">
          <p className="rm-hero-reveal text-[11px] font-semibold tracking-[0.35em] text-[#8B1E24] uppercase dark:text-[#F1D382]">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <span className="rm-hero-reveal mt-3 inline-block rounded-full border border-[#D4AF37]/45 bg-[#8B1E24]/10 px-4 py-1 text-[11px] font-bold tracking-[0.25em] text-[#8B1E24] uppercase dark:text-[#F1D382]">
            {data.category} Celebration
          </span>
          <h1 className="rm-hero-reveal mt-3 font-display text-4xl font-bold text-[#8B1E24] sm:text-5xl dark:text-[#F5D98B]">
            {data.title}
          </h1>
          <p className="rm-hero-reveal mt-2 font-display text-3xl italic text-[#B86E18] dark:text-[#F1D382]">
            {primaryNames}
          </p>

          {data.heroImage?.url && (
            <div className="rm-hero-reveal mx-auto mt-6 max-w-[240px] overflow-hidden rounded-t-[999px] rounded-b-2xl border-2 border-[#D4AF37]/60 p-1 shadow-lg">
              <div className="aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(data.heroImage.url, 800)}
                  alt={primaryNames}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}

          <div className="rm-hero-reveal mt-6 flex flex-col items-center gap-1 text-xs font-semibold tracking-widest uppercase opacity-65">
            <span>Scroll down</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </div>
        </div>
      </section>

      {/* STAGE 2: SCRATCH TO REVEAL THE DATE + GROOM & BRIDE / HOST NAMES */}
      <ThreeDStage id="stage-couple">
        <div className="space-y-8 rounded-3xl border border-[#D4AF37]/40 bg-white/85 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12 dark:bg-[#1E0F12]/85">
          <ScratchRevealDate dateIso={data.mainEventDate} />

          <div className="mx-auto h-px w-32 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

          <div>
            <p className="text-xs font-bold tracking-[0.28em] text-[#C69214] uppercase">
              You Are Invited To Celebrate
            </p>
            <h2 className="mt-2 font-display text-5xl font-bold text-[#8B1E24] sm:text-6xl dark:text-[#F5D98B]">
              {primaryNames}
            </h2>
            {data.hashtag && (
              <p className="mt-2 text-sm font-semibold tracking-wider text-[#B86E18] dark:text-amber-300">
                {data.hashtag}
              </p>
            )}
            {data.hostNames && (
              <p className="mt-4 font-royal text-xs font-bold tracking-[0.22em] uppercase opacity-80">
                {data.hostNames}
              </p>
            )}
            {data.parentsInfo && (
              <p className="mt-3 font-display text-xl leading-relaxed sm:text-2xl">
                {data.parentsInfo}
              </p>
            )}
            {data.welcomeMessage && (
              <p className="mt-3 text-sm leading-relaxed opacity-80">
                {data.welcomeMessage}
              </p>
            )}
          </div>
        </div>
      </ThreeDStage>

      {/* STAGE 3: VERTICAL GOLDEN TIMELINE & COUNTDOWN */}
      <ThreeDStage id="stage-images">
        <div className="rounded-3xl border border-[#D4AF37]/40 bg-white/85 p-6 shadow-2xl backdrop-blur-md sm:p-10 dark:bg-[#1E0F12]/85">
          <p className="text-center font-display text-3xl italic text-[#8B1E24] sm:text-4xl dark:text-[#F5D98B]">
            Wedding Timeline
          </p>
          <div className="mt-6">
            <GoldenTimeline events={data.events} />
          </div>

          <div className="mt-10 border-t border-[#D4AF37]/25 pt-8 text-center">
            <p className="mb-4 font-display text-2xl italic">
              The Celebration Begins
            </p>
            <CountdownTimer
              targetDate={data.mainEventDate}
              accentClass="text-[#8B1E24] dark:text-[#F1D382]"
              boxClass="border border-[#D4AF37]/40 bg-[#FFFBF2]/90 dark:bg-black/40"
            />
          </div>
        </div>
      </ThreeDStage>

      {/* STAGE 4: VENUE DETAILS WITH GOOGLE MAPS */}
      <ThreeDStage id="stage-venue">
        <div className="rounded-3xl border border-[#D4AF37]/40 bg-white/85 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12 dark:bg-[#1E0F12]/85">
          <p className="font-display text-3xl italic text-[#8B1E24] dark:text-[#F5D98B]">
            Location
          </p>
          <h2 className="mt-2 font-royal text-2xl font-bold sm:text-3xl">
            {data.venue.name}
          </h2>
          <p className="mt-2 text-sm opacity-80">
            {data.venue.address}, {data.venue.city} •{" "}
            {formatEventDate(data.mainEventDate)}
          </p>

          {data.dressCode && (
            <div className="mt-6 inline-flex flex-col items-center rounded-2xl border border-[#D4AF37]/30 bg-[#FFFBF2]/80 px-6 py-3 dark:bg-black/25">
              <span className="text-[10px] font-bold tracking-[0.25em] text-[#C69214] uppercase">
                Dress Code
              </span>
              <span className="mt-1 text-sm font-medium">{data.dressCode}</span>
              <div className="mt-2 flex gap-2">
                {["#E8D5C4", "#D4AF37", "#8B1E24", "#6C8B74"].map((swatch) => (
                  <span
                    key={swatch}
                    className="h-5 w-5 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: swatch }}
                  />
                ))}
              </div>
            </div>
          )}

          {data.venue.mapUrl && (
            <div className="mt-6">
              <a
                href={data.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
              >
                <MapPin className="h-4 w-4" />
                Open in Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </ThreeDStage>

      {/* STAGE 5: CONTACT PERSON NAMES */}
      <ThreeDStage id="stage-contacts">
        <div className="rounded-3xl border border-[#D4AF37]/40 bg-white/85 p-8 shadow-2xl backdrop-blur-md sm:p-10 dark:bg-[#1E0F12]/85">
          <p className="text-center text-xs font-bold tracking-[0.25em] text-[#C69214] uppercase">
            Family Contacts
          </p>
          <h2 className="mt-2 text-center font-display text-4xl font-bold text-[#8B1E24] dark:text-[#F5D98B]">
            Reach Out To Us
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {data.contacts.map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/30 bg-[#FFFBF2]/70 p-4 dark:bg-black/30"
              >
                <div>
                  <p className="font-royal text-base font-bold">{c.name}</p>
                  <p className="text-xs opacity-75">{c.relation}</p>
                  <p className="mt-1 text-xs font-mono opacity-70">{c.phone}</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`tel:${c.phone}`}
                    aria-label={`Call ${c.name}`}
                    className="rounded-full bg-[#8B1E24]/15 p-2.5 text-[#8B1E24] transition hover:scale-110 dark:bg-[#D4AF37]/20 dark:text-[#F1D382]"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                  <a
                    href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${c.name}`}
                    className="rounded-full bg-[#145A46]/15 p-2.5 text-[#145A46] transition hover:scale-110 dark:text-emerald-400"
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
            cardClass="border border-[#D4AF37]/40 bg-white/90 dark:bg-[#1E0F12]/90 backdrop-blur-md"
            buttonClass="bg-gradient-to-r from-[#8B1E24] to-[#B83243] text-white"
          />
        </ThreeDStage>
      )}

      {/* STAGE 7 (END): PHOTO GALLERY (MAX 6 PHOTOS) */}
      {data.galleryImages && data.galleryImages.length > 0 && (
        <ThreeDStage id="stage-gallery" className="pb-28">
          <div className="rounded-3xl border border-[#D4AF37]/40 bg-white/85 p-6 shadow-2xl backdrop-blur-md sm:p-10 dark:bg-[#1E0F12]/85">
            <p className="text-center text-xs font-bold tracking-[0.25em] text-[#C69214] uppercase">
              Cherished Memories
            </p>
            <h2 className="mb-6 mt-1 text-center font-display text-4xl font-bold text-[#8B1E24] dark:text-[#F5D98B]">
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
