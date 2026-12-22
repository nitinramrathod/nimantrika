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

export function UdaipurPalaceTemplate({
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

      gsap.fromTo(
        ".up-iris",
        { clipPath: "circle(0% at 50% 50%)", opacity: 0 },
        {
          clipPath: "circle(80% at 50% 50%)",
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
        }
      );

      gsap.from(".up-hero-text", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".up-connector", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".up-timeline-row",
          start: "top 80%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".up-fade").forEach((el) => {
        gsap.from(el, {
          y: 32,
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
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#F4F6FA] text-[#142850] dark:bg-[#081021] dark:text-[#E6EEF8]"
    >
      {/* CENTERED ROYAL MEWAR CREST HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#142850] via-[#1C386B] to-[#27496D] px-4 pb-20 pt-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="up-hero-text text-xs font-bold tracking-[0.35em] text-[#A8C6DF] uppercase">
            Royal Mewar Invitation • {data.title}
          </p>
          <h1 className="up-hero-text mt-4 font-display text-5xl font-bold tracking-wide sm:text-7xl">
            {primaryNames}
          </h1>
          <p className="up-hero-text mt-3 text-sm tracking-[0.2em] text-sky-100/80 uppercase">
            {formatEventDate(data.mainEventDate)} • {data.venue.city}
          </p>

          {/* DOUBLE-ARCH MEWAR JHAROKHA PORTRAIT */}
          {data.heroImage?.url && (
            <div className="up-iris mx-auto mt-10 max-w-xs rounded-t-[999px] border-2 border-[#A8C6DF]/60 bg-white/10 p-2 backdrop-blur-md">
              <div className="aspect-[3/4] overflow-hidden rounded-t-[999px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getOptimizedImageUrl(data.heroImage.url, 900)}
                  alt={primaryNames}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}

          <div className="up-hero-text mt-10">
            <CountdownTimer
              targetDate={data.mainEventDate}
              accentClass="text-[#D6DFEC]"
              boxClass="border border-sky-200/30 bg-white/10 backdrop-blur-md"
              labelClass="text-sky-100/70"
            />
          </div>
        </div>
      </section>

      {/* SPLIT-SCREEN COUPLE DOSSIER & LINEAGE */}
      <section className="up-fade mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-8 rounded-3xl border border-[#27496D]/20 bg-white p-8 shadow-lg md:grid-cols-12 dark:border-sky-200/15 dark:bg-[#0D1A33]">
          <div className="md:col-span-5 flex justify-center gap-4">
            {data.partnerOneImage?.url && (
              <div className="text-center">
                <div className="h-44 w-32 overflow-hidden rounded-t-full border-2 border-[#27496D] shadow-md dark:border-[#A8C6DF]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerOneImage.url, 500)}
                    alt={data.partnerOneName || "Groom"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 font-royal text-xs font-bold">
                  {data.partnerOneName || "Groom"}
                </p>
              </div>
            )}
            {data.partnerTwoImage?.url && (
              <div className="text-center">
                <div className="h-44 w-32 overflow-hidden rounded-t-full border-2 border-[#27496D] shadow-md dark:border-[#A8C6DF]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerTwoImage.url, 500)}
                    alt={data.partnerTwoName || "Bride"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 font-royal text-xs font-bold">
                  {data.partnerTwoName || "Bride"}
                </p>
              </div>
            )}
          </div>

          <div className="md:col-span-7 text-left">
            {data.hostNames && (
              <p className="text-xs font-bold tracking-[0.25em] text-[#27496D] uppercase dark:text-[#A8C6DF]">
                {data.hostNames}
              </p>
            )}
            {data.parentsInfo && (
              <p className="mt-3 font-display text-2xl font-medium leading-relaxed">
                {data.parentsInfo}
              </p>
            )}
            {data.welcomeMessage && (
              <p className="mt-3 text-sm opacity-80">{data.welcomeMessage}</p>
            )}
          </div>
        </div>
      </section>

      {/* CONNECTED CEREMONY TRACK */}
      {data.events && data.events.length > 0 && (
        <section className="up-timeline-row mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.25em] text-[#27496D] uppercase dark:text-[#A8C6DF]">
              Royal Itinerary
            </p>
            <h2 className="mt-1 font-display text-4xl font-bold">
              Palace Celebrations
            </h2>
          </div>

          <div className="relative mt-10">
            <div className="up-connector hidden md:block absolute left-8 right-8 top-6 h-0.5 bg-[#27496D]/30 dark:bg-sky-300/30" />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {data.events.map((ev, idx) => (
                <div
                  key={`${ev.title}-${idx}`}
                  className="up-fade relative rounded-2xl border border-[#27496D]/20 bg-white p-5 shadow-sm dark:border-sky-200/15 dark:bg-[#0D1A33]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#142850] font-royal text-xs font-bold text-white dark:bg-[#A8C6DF] dark:text-[#081021]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-royal text-base font-bold">
                    {ev.title}
                  </h3>
                  <div className="mt-2 space-y-1 text-xs opacity-80">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#27496D] dark:text-[#A8C6DF]" />
                      {ev.date}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#27496D] dark:text-[#A8C6DF]" />
                      {ev.time}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#27496D] dark:text-[#A8C6DF]" />
                      {ev.venue}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* VENUE & CONTACTS */}
      <section className="up-fade mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-[#142850] p-8 text-white shadow-xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#A8C6DF] uppercase">
              Palace Venue
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold">
              {data.venue.name}
            </h3>
            <p className="mt-2 text-sm text-sky-100/80">
              {data.venue.address}, {data.venue.city}
            </p>
            {data.venue.mapUrl && (
              <a
                href={data.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-[#142850] transition hover:bg-sky-100"
              >
                <MapPin className="h-3.5 w-3.5" />
                Open in Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <div className="rounded-3xl border border-[#27496D]/20 bg-white p-8 shadow-sm dark:border-sky-200/15 dark:bg-[#0D1A33]">
            <p className="text-xs font-bold tracking-[0.2em] text-[#27496D] uppercase dark:text-[#A8C6DF]">
              Royal Concierge
            </p>
            <div className="mt-4 space-y-3">
              {data.contacts.map((c, idx) => (
                <div
                  key={`${c.name}-${idx}`}
                  className="flex items-center justify-between rounded-2xl border border-[#27496D]/15 px-4 py-2.5 dark:border-sky-200/15"
                >
                  <div>
                    <p className="text-sm font-bold">{c.name}</p>
                    <p className="text-xs opacity-70">{c.relation}</p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`tel:${c.phone}`}
                      className="rounded-full bg-[#142850]/10 p-2 text-[#142850] dark:bg-sky-200/15 dark:text-sky-200"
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

      {data.rsvpEnabled && (
        <section className="up-fade px-4 py-12">
          <RsvpSection
            slug={data.slug}
            isPreview={isPreview}
            cardClass="border border-[#27496D]/25 bg-white dark:bg-[#0D1A33]"
            buttonClass="bg-[#142850] text-white dark:bg-[#A8C6DF] dark:text-[#081021]"
          />
        </section>
      )}

      {data.galleryImages && data.galleryImages.length > 0 && (
        <section className="up-fade mx-auto max-w-5xl px-4 py-12 pb-28 sm:px-6">
          <h2 className="mb-6 text-center font-display text-4xl font-bold">
            Royal Gallery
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
