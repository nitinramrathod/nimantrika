"use client";

import { useRef, useState } from "react";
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
  Sparkles,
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

export function BanarasiCrimsonTemplate({
  data,
  isPreview = false,
}: TemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const [unveiled, setUnveiled] = useState(isPreview);

  const primaryNames =
    data.partnerOneName && data.partnerTwoName
      ? `${data.partnerOneName} & ${data.partnerTwoName}`
      : data.hostNames || data.title;

  const handleUnveil = () => {
    gsap.to(veilRef.current, {
      scaleY: 0,
      transformOrigin: "top center",
      duration: 0.9,
      ease: "power4.inOut",
      onComplete: () => setUnveiled(true),
    });
  };

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      if (unveiled) {
        gsap.from(".bc-hero-stagger", {
          x: -32,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
        });

        gsap.from(".bc-halo", {
          scale: 0.78,
          opacity: 0,
          duration: 1.05,
          ease: "back.out(1.4)",
        });
      }

      gsap.utils.toArray<HTMLElement>(".bc-step-card").forEach((el, idx) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.75,
          delay: idx * 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef, dependencies: [unveiled] }
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-clip bg-[#FDF5E6] text-[#2B1210] dark:bg-[#140708] dark:text-[#F9EEDB]"
    >
      {/* SILK ZARI UNVEIL CURTAIN */}
      {!unveiled && (
        <div
          ref={veilRef}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#7A1219] via-[#540B10] to-[#2B0407] p-6 text-center text-[#FDF5E6]"
        >
          <div className="border-y-2 border-[#E0A938]/60 px-8 py-10 max-w-md">
            <p className="text-xs font-bold tracking-[0.35em] text-[#E0A938] uppercase">
              ॥ शुभ विवाह निमंत्रण ॥
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
              {primaryNames}
            </h2>
            <p className="mt-2 text-xs tracking-[0.2em] text-amber-200/80 uppercase">
              {data.title}
            </p>
            <button
              type="button"
              onClick={handleUnveil}
              className="mt-8 inline-flex items-center gap-2 bg-[#E0A938] px-7 py-3 text-xs font-bold tracking-[0.2em] text-[#2B0407] uppercase shadow-xl transition hover:bg-[#f0bd52]"
            >
              <Sparkles className="h-4 w-4" />
              Unfurl Invitation
            </button>
          </div>
        </div>
      )}

      {/* TOP WOVEN ZARI BORDER */}
      <div className="h-3 w-full bg-[repeating-linear-gradient(90deg,#7A1219_0px,#7A1219_24px,#E0A938_24px,#E0A938_48px)]" />

      {/* HERO WITH VERTICAL SANSKRIT SIDE RAIL */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="hidden lg:col-span-1 lg:flex lg:flex-col lg:items-center lg:gap-4">
            <div className="h-24 w-px bg-[#E0A938]" />
            <span className="[writing-mode:vertical-rl] font-royal text-xs font-bold tracking-[0.35em] text-[#7A1219] uppercase dark:text-[#E0A938]">
              शुभ विवाह • {data.category}
            </span>
            <div className="h-24 w-px bg-[#E0A938]" />
          </div>

          <div className="lg:col-span-6">
            <p className="bc-hero-stagger text-xs font-bold tracking-[0.3em] text-[#B87D14] uppercase dark:text-[#E0A938]">
              {data.title}
            </p>
            <h1 className="bc-hero-stagger mt-3 font-display text-5xl font-bold leading-none text-[#7A1219] sm:text-7xl dark:text-[#F5CF7B]">
              {primaryNames}
            </h1>
            {data.hashtag && (
              <p className="bc-hero-stagger mt-2 text-sm font-semibold tracking-wider text-[#9A3412] dark:text-amber-300">
                {data.hashtag}
              </p>
            )}
            <p className="bc-hero-stagger mt-5 border-l-4 border-[#E0A938] pl-4 text-sm font-semibold uppercase tracking-widest">
              {formatEventDate(data.mainEventDate)}
              <span className="block text-xs opacity-75">
                {data.venue.name}, {data.venue.city}
              </span>
            </p>

            <div className="bc-hero-stagger mt-8 max-w-md">
              <CountdownTimer
                targetDate={data.mainEventDate}
                accentClass="text-[#7A1219] dark:text-[#F5CF7B]"
                boxClass="border-2 border-[#E0A938]/50 bg-white/80 dark:bg-[#230B0D]/85"
              />
            </div>
          </div>

          {/* CIRCULAR TEMPLE HALO PORTRAIT */}
          <div className="lg:col-span-5 flex justify-center">
            {data.heroImage?.url && (
              <div className="bc-halo relative h-80 w-80 rounded-full border-4 border-[#E0A938] p-2 shadow-2xl sm:h-96 sm:w-96">
                <div className="h-full w-full overflow-hidden rounded-full border-2 border-[#7A1219]/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.heroImage.url, 900)}
                    alt={primaryNames}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* COUPLE MEDALLIONS & ZARI TAPESTRY BLESSINGS */}
      <section className="border-y border-[#E0A938]/35 bg-[#7A1219] py-14 text-[#FDF5E6]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          {(data.partnerOneImage?.url || data.partnerTwoImage?.url) && (
            <div className="mb-8 flex flex-wrap items-center justify-center gap-8">
              {data.partnerOneImage?.url && (
                <div className="flex flex-col items-center">
                  <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-[#E0A938] shadow-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getOptimizedImageUrl(data.partnerOneImage.url, 500)}
                      alt={data.partnerOneName || "Groom"}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 font-display text-2xl font-bold text-[#F5CF7B]">
                    {data.partnerOneName || "Groom"}
                  </p>
                </div>
              )}

              <span className="font-display text-4xl italic text-[#E0A938]">
                &amp;
              </span>

              {data.partnerTwoImage?.url && (
                <div className="flex flex-col items-center">
                  <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-[#E0A938] shadow-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getOptimizedImageUrl(data.partnerTwoImage.url, 500)}
                      alt={data.partnerTwoName || "Bride"}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 font-display text-2xl font-bold text-[#F5CF7B]">
                    {data.partnerTwoName || "Bride"}
                  </p>
                </div>
              )}
            </div>
          )}

          {data.hostNames && (
            <p className="font-royal text-xs font-bold tracking-[0.3em] text-[#E0A938] uppercase">
              {data.hostNames}
            </p>
          )}
          {data.parentsInfo && (
            <p className="mt-3 font-display text-2xl leading-relaxed sm:text-3xl">
              {data.parentsInfo}
            </p>
          )}
          {data.welcomeMessage && (
            <p className="mt-3 text-sm text-amber-100/80">
              {data.welcomeMessage}
            </p>
          )}
        </div>
      </section>

      {/* STEPPED TEMPLE-PILLAR CEREMONY CARDS */}
      {data.events && data.events.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.3em] text-[#B87D14] uppercase">
              Sacred Rituals
            </p>
            <h2 className="mt-1 font-display text-4xl font-bold text-[#7A1219] dark:text-[#F5CF7B]">
              Wedding Itinerary
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {data.events.map((ev, idx) => (
              <div
                key={`${ev.title}-${idx}`}
                className={`bc-step-card border-l-4 border-[#E0A938] bg-white p-6 shadow-md dark:bg-[#220B0D] ${
                  idx % 2 === 1 ? "md:translate-y-4" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-royal text-lg font-bold text-[#7A1219] dark:text-[#F5CF7B]">
                    {ev.title}
                  </h3>
                  <span className="font-royal text-xs font-bold text-[#E0A938]">
                    #{idx + 1}
                  </span>
                </div>
                <div className="mt-3 space-y-1.5 text-sm opacity-85">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#E0A938]" />
                    {ev.date}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#E0A938]" />
                    {ev.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#E0A938]" />
                    {ev.venue}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VENUE BANNER & CONTACT PILLS */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="bc-step-card border-2 border-[#E0A938]/50 bg-white p-8 text-center shadow-lg dark:bg-[#220B0D]">
          <p className="text-xs font-bold tracking-[0.25em] text-[#B87D14] uppercase">
            Venue &amp; Directions
          </p>
          <h3 className="mt-2 font-display text-3xl font-bold text-[#7A1219] dark:text-[#F5CF7B]">
            {data.venue.name}
          </h3>
          <p className="mt-1 text-sm opacity-80">
            {data.venue.address}, {data.venue.city}
          </p>
          {data.venue.mapUrl && (
            <a
              href={data.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-[#7A1219] px-7 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-md transition hover:brightness-110"
            >
              <MapPin className="h-4 w-4 text-[#E0A938]" />
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          {data.contacts.length > 0 && (
            <div className="mt-8 flex flex-wrap justify-center gap-3 border-t border-[#E0A938]/30 pt-6">
              {data.contacts.map((c, idx) => (
                <div
                  key={`${c.name}-${idx}`}
                  className="flex items-center gap-3 rounded-full border border-[#E0A938]/40 bg-[#FDF5E6] px-4 py-2 text-xs dark:bg-[#140708]"
                >
                  <div className="text-left">
                    <p className="font-bold">{c.name}</p>
                    <p className="text-[10px] opacity-70">{c.relation}</p>
                  </div>
                  <a
                    href={`tel:${c.phone}`}
                    className="rounded-full bg-[#7A1219] p-1.5 text-white"
                  >
                    <Phone className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-emerald-700 p-1.5 text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BEST WISHES & RSVP */}
      {data.rsvpEnabled && (
        <section className="bc-step-card px-4 py-10">
          <RsvpSection
            slug={data.slug}
            isPreview={isPreview}
            cardClass="border-2 border-[#E0A938]/45 bg-white dark:bg-[#220B0D]"
            buttonClass="bg-[#7A1219] text-white"
          />
        </section>
      )}

      {/* GALLERY */}
      {data.galleryImages && data.galleryImages.length > 0 && (
        <section className="bc-step-card mx-auto max-w-5xl px-4 py-12 pb-28 sm:px-6">
          <h2 className="mb-6 text-center font-display text-4xl font-bold text-[#7A1219] dark:text-[#F5CF7B]">
            Royal Album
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
