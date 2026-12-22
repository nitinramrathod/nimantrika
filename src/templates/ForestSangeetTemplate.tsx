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
  Leaf,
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

export function ForestSangeetTemplate({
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

      gsap.from(".fs-hero", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.to(".fs-leaf-sway", {
        rotation: 8,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.utils.toArray<HTMLElement>(".fs-reveal").forEach((el) => {
        gsap.from(el, {
          y: 32,
          scale: 0.96,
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
      className="relative min-h-screen overflow-x-clip bg-[#F7F3EB] text-[#133C2D] dark:bg-[#081A13] dark:text-[#EDF3EE]"
    >
      {/* SWAYING BOTANICAL LEAF DECOR */}
      <svg
        viewBox="0 0 200 200"
        className="fs-leaf-sway pointer-events-none fixed -right-10 -top-10 h-64 w-64 text-[#5A7D6C]/25"
        fill="none"
      >
        <path d="M180 20 C120 50, 80 110, 40 180" stroke="currentColor" strokeWidth="3" />
        <ellipse cx="110" cy="80" rx="26" ry="11" transform="rotate(35 110 80)" fill="currentColor" />
        <ellipse cx="80" cy="125" rx="24" ry="10" transform="rotate(20 80 125)" fill="currentColor" />
      </svg>

      {/* STACKED EDITORIAL HERO + CAPSULE PORTRAIT */}
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-16 text-center sm:px-6">
        <span className="fs-hero inline-flex items-center gap-1.5 rounded-full bg-[#C45C3E] px-4 py-1.5 text-xs font-bold tracking-[0.22em] text-white uppercase">
          <Leaf className="h-3.5 w-3.5" />
          {data.category} • {data.title}
        </span>

        <h1 className="fs-hero mt-5 font-display text-5xl font-bold leading-tight text-[#133C2D] sm:text-7xl dark:text-[#D9E8DE]">
          {primaryNames}
        </h1>

        <p className="fs-hero mt-3 text-sm font-semibold tracking-widest text-[#C45C3E] uppercase dark:text-[#E28568]">
          {formatEventDate(data.mainEventDate)} • {data.venue.city}
        </p>

        {data.heroImage?.url && (
          <div className="fs-hero mx-auto mt-8 max-w-xs overflow-hidden rounded-full border-4 border-[#133C2D]/20 bg-white p-2 shadow-2xl dark:border-[#5A7D6C]/40 dark:bg-[#0E291F]">
            <div className="aspect-[3/4] overflow-hidden rounded-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getOptimizedImageUrl(data.heroImage.url, 900)}
                alt={primaryNames}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}

        <div className="fs-hero mt-9">
          <CountdownTimer
            targetDate={data.mainEventDate}
            accentClass="text-[#C45C3E] dark:text-[#E28568]"
            boxClass="border border-[#5A7D6C]/35 bg-white/85 dark:bg-[#0E291F]/85"
          />
        </div>
      </section>

      {/* ORGANIC ASYMMETRIC COUPLE CARDS & BLESSINGS */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        {(data.partnerOneImage?.url || data.partnerTwoImage?.url) && (
          <div className="mb-10 grid gap-6 sm:grid-cols-2">
            {data.partnerOneImage?.url && (
              <div className="fs-reveal flex items-center gap-4 rounded-tl-[3rem] rounded-br-[3rem] border border-[#5A7D6C]/30 bg-white p-5 shadow-md dark:bg-[#0E291F]">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#C45C3E]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerOneImage.url, 500)}
                    alt={data.partnerOneName || "Groom"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#C45C3E] uppercase">
                    Groom
                  </p>
                  <h3 className="font-display text-3xl font-bold">
                    {data.partnerOneName || "Groom"}
                  </h3>
                </div>
              </div>
            )}

            {data.partnerTwoImage?.url && (
              <div className="fs-reveal flex items-center gap-4 rounded-tr-[3rem] rounded-bl-[3rem] border border-[#5A7D6C]/30 bg-white p-5 shadow-md dark:bg-[#0E291F]">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#C45C3E]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getOptimizedImageUrl(data.partnerTwoImage.url, 500)}
                    alt={data.partnerTwoName || "Bride"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#C45C3E] uppercase">
                    Bride
                  </p>
                  <h3 className="font-display text-3xl font-bold">
                    {data.partnerTwoName || "Bride"}
                  </h3>
                </div>
              </div>
            )}
          </div>
        )}

        {(data.parentsInfo || data.welcomeMessage) && (
          <div className="fs-reveal rounded-3xl bg-[#133C2D] p-8 text-center text-[#F7F3EB] shadow-xl">
            {data.hostNames && (
              <p className="text-xs font-bold tracking-[0.25em] text-[#E28568] uppercase">
                {data.hostNames}
              </p>
            )}
            {data.parentsInfo && (
              <p className="mt-3 font-display text-2xl leading-relaxed">
                {data.parentsInfo}
              </p>
            )}
            {data.welcomeMessage && (
              <p className="mt-3 text-sm text-emerald-100/80">
                {data.welcomeMessage}
              </p>
            )}
          </div>
        )}
      </section>

      {/* VERTICAL BOTANICAL SPINE TIMELINE */}
      {data.events && data.events.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <h2 className="mb-10 text-center font-display text-4xl font-bold">
            Garden Festivities
          </h2>
          <div className="relative space-y-6 border-l-2 border-[#5A7D6C]/45 pl-6">
            {data.events.map((ev, idx) => (
              <div
                key={`${ev.title}-${idx}`}
                className="fs-reveal relative rounded-2xl border border-[#5A7D6C]/25 bg-white p-5 shadow-sm dark:bg-[#0E291F]"
              >
                <span className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-2 border-[#F7F3EB] bg-[#C45C3E]" />
                <h3 className="font-royal text-base font-bold text-[#C45C3E] dark:text-[#E28568]">
                  {ev.title}
                </h3>
                <div className="mt-2 flex flex-wrap gap-4 text-xs opacity-80">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#5A7D6C]" />
                    {ev.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#5A7D6C]" />
                    {ev.time}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#5A7D6C]" />
                    {ev.venue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TERRACOTTA VENUE & EMERALD CONTACTS */}
      <section className="fs-reveal mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-[#C45C3E] p-7 text-white shadow-xl">
            <p className="text-xs font-bold tracking-[0.2em] text-amber-100 uppercase">
              Destination
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold">
              {data.venue.name}
            </h3>
            <p className="mt-2 text-sm text-amber-50/85">
              {data.venue.address}, {data.venue.city}
            </p>
            {data.venue.mapUrl && (
              <a
                href={data.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#C45C3E]"
              >
                <MapPin className="h-3.5 w-3.5" />
                Open in Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <div className="rounded-3xl border border-[#5A7D6C]/30 bg-white p-7 dark:bg-[#0E291F]">
            <p className="text-xs font-bold tracking-[0.2em] text-[#5A7D6C] uppercase">
              Family Contacts
            </p>
            <div className="mt-4 space-y-3">
              {data.contacts.map((c, idx) => (
                <div
                  key={`${c.name}-${idx}`}
                  className="flex items-center justify-between rounded-2xl border border-[#5A7D6C]/20 px-4 py-2.5"
                >
                  <div>
                    <p className="text-sm font-bold">{c.name}</p>
                    <p className="text-xs opacity-70">{c.relation}</p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`tel:${c.phone}`}
                      className="rounded-full bg-[#C45C3E]/15 p-2 text-[#C45C3E]"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                    <a
                      href={`https://wa.me/${formatPhoneForWhatsApp(c.phone)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#133C2D]/15 p-2 text-[#133C2D] dark:text-emerald-300"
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
        <section className="fs-reveal px-4 py-12">
          <RsvpSection
            slug={data.slug}
            isPreview={isPreview}
            cardClass="border border-[#5A7D6C]/30 bg-white dark:bg-[#0E291F]"
            buttonClass="bg-[#133C2D] text-white dark:bg-[#C45C3E]"
          />
        </section>
      )}

      {data.galleryImages && data.galleryImages.length > 0 && (
        <section className="fs-reveal mx-auto max-w-4xl px-4 py-12 pb-28 sm:px-6">
          <h2 className="mb-6 text-center font-display text-4xl font-bold">
            Moments in Bloom
          </h2>
          <GalleryLightbox images={data.galleryImages.slice(0, 6)} polaroid />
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
