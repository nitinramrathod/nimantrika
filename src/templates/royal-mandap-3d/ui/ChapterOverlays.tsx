"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  Volume2,
  VolumeX,
  RotateCcw,
  FastForward,
  Calendar,
  Clock,
  X,
  Compass,
  Sparkles,
} from "lucide-react";
import type { InvitationData } from "@/types/invitation";
import { formatEventDate, formatPhoneForWhatsApp, getOptimizedImageUrl } from "@/lib/utils";
import { CountdownTimer } from "@/components/invite/CountdownTimer";
import { GalleryLightbox } from "@/components/invite/GalleryLightbox";
import { RsvpSection } from "@/components/invite/RsvpSection";
import { FloatingShareBar } from "@/components/invite/FloatingShareBar";

interface ChapterOverlaysProps {
  data: InvitationData;
  progress: number;
  onJumpToProgress: (target: number) => void;
  isPreview?: boolean;
}

const CHAPTERS = [
  { id: 0, label: "Overview", target: 0.0, range: [0, 0.1] },
  { id: 1, label: "Gate", target: 0.18, range: [0.1, 0.28] },
  { id: 2, label: "Blessings", target: 0.37, range: [0.28, 0.46] },
  { id: 3, label: "Mandap", target: 0.56, range: [0.46, 0.66] },
  { id: 4, label: "Couple", target: 0.75, range: [0.66, 0.84] },
  { id: 5, label: "Venue & RSVP", target: 0.94, range: [0.84, 1.01] },
];

export function ChapterOverlays({
  data,
  progress,
  onJumpToProgress,
  isPreview = false,
}: ChapterOverlaysProps) {
  const [soundOn, setSoundOn] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);

  const primaryNames =
    data.partnerOneName && data.partnerTwoName
      ? `${data.partnerOneName} & ${data.partnerTwoName}`
      : data.hostNames || data.title;

  const activeChapter =
    CHAPTERS.find((c) => progress >= c.range[0] && progress < c.range[1]) ??
    CHAPTERS[5];

  // Sync card theme smoothly with the 3D world's Day -> Sunset -> Starry Night transition
  const isNightPhase = data.themePreference === "dark" || progress >= 0.52;

  const pillSurfaceClass = isNightPhase
    ? "border-[#E5C178]/35 bg-[#1B0C12]/88 text-[#F8EFE2]"
    : "border-[#C69214]/45 bg-[#FFF9EE]/90 text-[#3B181C]";

  const cardSurfaceClass = isNightPhase
    ? "border-[#E5C178]/40 bg-gradient-to-br from-[#240D15]/94 via-[#190A12]/94 to-[#0F0814]/95 text-[#FAF1E4] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
    : "border-[#C69214]/50 bg-gradient-to-br from-[#FFFBF2]/94 via-[#FAF0DC]/94 to-[#F2DFBE]/94 text-[#2D1418] shadow-[0_24px_60px_rgba(68,32,12,0.28)]";

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next && typeof window !== "undefined") {
        try {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext })
              .webkitAudioContext;
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(528, ctx.currentTime);
          gain.gain.setValueAtTime(0.04, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 1.8);
        } catch {
          // Ignore audio restriction
        }
      }
      return next;
    });
  };

  const dockRight = activeChapter.id % 2 === 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4 sm:p-6">
      {/* TOP BAR */}
      <div className="flex items-start justify-between gap-2">
        <div
          className={`pointer-events-auto inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold shadow-md backdrop-blur-md transition-colors duration-500 ${pillSurfaceClass}`}
        >
          <Compass className="h-3.5 w-3.5 text-[#C69214]" />
          <span>{activeChapter.label}</span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          {activeChapter.id < 5 ? (
            <button
              type="button"
              onClick={() => onJumpToProgress(0.94)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md transition hover:scale-105 ${pillSurfaceClass}`}
            >
              <span>Skip to Details</span>
              <FastForward className="h-3.5 w-3.5 text-[#C69214]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onJumpToProgress(0)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md transition hover:scale-105 ${pillSurfaceClass}`}
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#C69214]" />
              <span>Replay Tour</span>
            </button>
          )}
        </div>
      </div>

      {/* EDITORIAL TITLE FOR ESTABLISHING OVERVIEW (0% - 10%) */}
      <AnimatePresence mode="wait">
        {activeChapter.id === 0 ? (
          <motion.div
            key="overview-header"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="mb-auto mt-4 max-w-2xl"
          >
            <p
              className={`text-xs font-bold tracking-[0.28em] uppercase ${
                isNightPhase
                  ? "text-[#F1D382]"
                  : "text-[#7C161D] drop-shadow-[0_1px_8px_rgba(255,255,255,0.8)]"
              }`}
            >
              ॥ {data.category} • {formatEventDate(data.mainEventDate)} ॥
            </p>
            <h1
              className={`mt-1 font-display text-4xl font-bold leading-none sm:text-6xl ${
                isNightPhase
                  ? "text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
                  : "text-[#2D1418] drop-shadow-[0_2px_16px_rgba(255,251,242,0.9)]"
              }`}
            >
              {primaryNames}
            </h1>
            <p
              className={`mt-2 text-sm font-medium sm:text-base ${
                isNightPhase ? "text-amber-100/90" : "text-[#4A1C21]"
              }`}
            >
              {data.title} — Scroll to sail through our 3D wedding islands.
            </p>
          </motion.div>
        ) : (
          /* ROYAL MANDAP THEMED ALTERNATING SIDE CARD */
          <motion.div
            key={`card-${activeChapter.id}`}
            initial={{ opacity: 0, x: dockRight ? 36 : -36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dockRight ? 36 : -36 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={`pointer-events-auto relative my-auto w-full max-w-sm overflow-hidden rounded-3xl border p-5 backdrop-blur-xl transition-colors duration-500 sm:p-6 ${cardSurfaceClass} ${
              dockRight ? "md:ml-auto" : "md:mr-auto"
            } max-sm:mt-auto max-sm:mb-2 max-sm:max-h-[44vh] max-sm:overflow-y-auto`}
          >
            {/* Top Royal Gold & Crimson Accent Strip */}
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#8B1E24] via-[#E5C178] to-[#8B1E24]" />

            {/* Subtle Inner Gold Border Frame */}
            <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#D4AF37]/25" />

            <div className="relative z-10">
              {activeChapter.id === 1 && (
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.22em] text-[#C69214] uppercase">
                    <Sparkles className="h-3 w-3" />
                    01 • Royal Toran Gate
                  </span>
                  <h2 className="mt-1.5 font-display text-3xl font-bold text-[#8B1E24] dark:text-[#F5D98B]">
                    {primaryNames}
                  </h2>
                  <p className="mt-1 font-royal text-xs font-semibold uppercase tracking-wider opacity-75">
                    {data.title}
                  </p>
                  <div className="my-3 h-px w-20 bg-gradient-to-r from-[#D4AF37] to-transparent" />
                  <p className="text-sm font-semibold">
                    {formatEventDate(data.mainEventDate)}
                  </p>
                  <p className="text-xs opacity-80">
                    {data.venue.name}, {data.venue.city}
                  </p>
                  <button
                    type="button"
                    onClick={() => onJumpToProgress(0.37)}
                    className="mt-4 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-5 py-2 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
                  >
                    Next: Family Blessings →
                  </button>
                </div>
              )}

              {activeChapter.id === 2 && (
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.22em] text-[#C69214] uppercase">
                    <Sparkles className="h-3 w-3" />
                    02 • Sangeet &amp; Blessings
                  </span>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-[#8B1E24] dark:text-[#F5D98B]">
                    {data.hostNames || "With Love & Blessings"}
                  </h2>
                  {data.parentsInfo && (
                    <p className="mt-3 text-sm leading-relaxed opacity-90">
                      {data.parentsInfo}
                    </p>
                  )}
                  {data.welcomeMessage && (
                    <p className="mt-2 text-xs leading-relaxed opacity-75">
                      {data.welcomeMessage}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => onJumpToProgress(0.56)}
                    className="mt-4 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-5 py-2 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
                  >
                    Next: Sacred Mandap →
                  </button>
                </div>
              )}

              {activeChapter.id === 3 && (
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.22em] text-[#C69214] uppercase">
                    <Sparkles className="h-3 w-3" />
                    03 • Sacred Mandap Schedule
                  </span>
                  <div className="mt-3 space-y-2.5">
                    {data.events.map((ev, idx) => (
                      <div
                        key={`${ev.title}-${idx}`}
                        className="rounded-xl border border-[#D4AF37]/30 bg-black/[0.04] p-3 dark:bg-white/5"
                      >
                        <p className="font-royal text-xs font-bold text-[#D4AF37]">
                          {ev.title}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 text-[11px] opacity-85">
                          <Calendar className="h-3 w-3 text-[#C69214]" />
                          {ev.date} • <Clock className="h-3 w-3 text-[#C69214]" />{" "}
                          {ev.time}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeChapter.id === 4 && (
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.22em] text-[#C69214] uppercase">
                    <Sparkles className="h-3 w-3" />
                    04 • Couple Stage &amp; Gallery
                  </span>
                  {(data.partnerOneImage?.url || data.partnerTwoImage?.url) && (
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {data.partnerOneImage?.url && (
                        <div className="flex flex-col items-center">
                          <div className="aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-xl border-2 border-[#D4AF37]/60">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={getOptimizedImageUrl(data.partnerOneImage.url, 500)}
                              alt={data.partnerOneName || "Groom"}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <span className="mt-1 font-display text-sm font-bold">
                            {data.partnerOneName || "Groom"}
                          </span>
                        </div>
                      )}
                      {data.partnerTwoImage?.url && (
                        <div className="flex flex-col items-center">
                          <div className="aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-xl border-2 border-[#D4AF37]/60">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={getOptimizedImageUrl(data.partnerTwoImage.url, 500)}
                              alt={data.partnerTwoName || "Bride"}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <span className="mt-1 font-display text-sm font-bold">
                            {data.partnerTwoName || "Bride"}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                  <div className="mt-3">
                    <CountdownTimer
                      targetDate={data.mainEventDate}
                      accentClass="text-[#E5C178]"
                      boxClass="border border-[#D4AF37]/35 bg-black/25"
                    />
                  </div>
                  {data.galleryImages.length > 0 && (
                    <div className="mt-4">
                      <GalleryLightbox images={data.galleryImages.slice(0, 6)} />
                    </div>
                  )}
                </div>
              )}

              {activeChapter.id === 5 && (
                <div className="space-y-4">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.22em] text-[#C69214] uppercase">
                      <Sparkles className="h-3 w-3" />
                      05 • Venue, Contacts &amp; Wishes
                    </span>
                    <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F5D98B]">
                      {data.venue.name}
                    </h2>
                    <p className="text-xs opacity-80">
                      {data.venue.address}, {data.venue.city}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {data.venue.mapUrl && (
                        <a
                          href={data.venue.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#E5C178] px-4 py-2 text-xs font-bold text-[#1B1014]"
                        >
                          <MapPin className="h-3.5 w-3.5" />
                          Google Maps
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {data.rsvpEnabled && (
                        <button
                          type="button"
                          onClick={() => setRsvpOpen(true)}
                          className="rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-4 py-2 text-xs font-semibold text-white"
                        >
                          Best Wishes &amp; RSVP
                        </button>
                      )}
                    </div>
                  </div>

                  {data.contacts.length > 0 && (
                    <div className="space-y-2 border-t border-[#D4AF37]/25 pt-3">
                      {data.contacts.map((c, idx) => (
                        <div
                          key={`${c.name}-${idx}`}
                          className="flex items-center justify-between text-xs"
                        >
                          <div>
                            <p className="font-bold">{c.name}</p>
                            <p className="text-[11px] opacity-75">
                              {c.relation}
                            </p>
                          </div>
                          <div className="flex gap-1.5">
                            <a
                              href={`tel:${c.phone}`}
                              className="rounded-full bg-[#D4AF37]/20 p-1.5 text-[#E5C178]"
                            >
                              <Phone className="h-3.5 w-3.5" />
                            </a>
                            <a
                              href={`https://wa.me/${formatPhoneForWhatsApp(
                                c.phone
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-full bg-emerald-500/20 p-1.5 text-emerald-300"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOTTOM FLOATING ROYAL NAVIGATION BAR */}
      <div
        className={`pointer-events-auto mx-auto mb-12 flex flex-wrap items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 shadow-xl backdrop-blur-md transition-colors duration-500 ${pillSurfaceClass}`}
      >
        {CHAPTERS.map((chap) => {
          const active = chap.id === activeChapter.id;
          return (
            <button
              key={chap.id}
              type="button"
              onClick={() => onJumpToProgress(chap.target)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                active
                  ? "bg-gradient-to-r from-[#8B1E24] to-[#B83243] text-white"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              {chap.label}
            </button>
          );
        })}

        <span className="mx-1 h-4 w-px bg-current opacity-20" />

        <button
          type="button"
          onClick={toggleSound}
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold opacity-80 hover:opacity-100"
        >
          {soundOn ? (
            <Volume2 className="h-3.5 w-3.5 text-[#C69214]" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
          <span className="hidden sm:inline">
            {soundOn ? "Sound on" : "Sound off"}
          </span>
        </button>
      </div>

      {/* RSVP MODAL */}
      {rsvpOpen && (
        <div
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setRsvpOpen(false)}
        >
          <div
            className="relative w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRsvpOpen(false)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <RsvpSection
              slug={data.slug}
              isPreview={isPreview}
              cardClass="border border-[#E5C178]/40 bg-[#1B1014] text-white"
              buttonClass="bg-[#E5C178] text-[#1B1014]"
            />
          </div>
        </div>
      )}

      <div className="pointer-events-auto">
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
