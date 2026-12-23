"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  Eye,
  QrCode,
  Share2,
  Smartphone,
  Sparkles,
  Wand2,
  Image as ImageIcon,
  MessageCircleHeart,
} from "lucide-react";
import { TEMPLATE_REGISTRY, CATEGORY_LABELS } from "@/templates/registry";
import { MandalaSvg } from "@/components/shared/MandalaSvg";
import { TemplateHeroPreviewCard, getDefaultTemplatePreviewSrc } from "@/components/landing/TemplateHeroPreviewCard";
import { ScrollSectionTracker } from "@/components/landing/ScrollSectionTracker";
import { Footer } from "@/components/shared/Footer";
import type { TemplateMetadata } from "@/types/invitation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FILTER_CATEGORIES = [
  "all",
  "wedding",
  "engagement",
  "reception",
  "haldi",
  "housewarming",
  "birthday",
  "other",
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Sign In Effortlessly",
    desc: "Create your Nimantrika account in seconds with email or Google OAuth to manage all your family celebrations.",
    icon: Sparkles,
  },
  {
    step: "02",
    title: "Pick a Royal Template",
    desc: "Choose from handcrafted Indian themes — Royal Marigold, Modern Velvet, Floral Pastel, or Festive Minimal.",
    icon: Wand2,
  },
  {
    step: "03",
    title: "Add Details & Photos",
    desc: "Enter couple/host names, muhurat timings, Google Maps venue, contacts, and upload photos to Cloudinary.",
    icon: ImageIcon,
  },
  {
    step: "04",
    title: "Share Link & QR Code",
    desc: "Publish to get a custom /invite/your-name link and downloadable PNG/SVG QR code ready for WhatsApp.",
    icon: QrCode,
  },
];

function TiltTemplateCard({
  template,
  overrideImageUrl,
}: {
  template: TemplateMetadata;
  overrideImageUrl?: string;
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 10, rotateY: x * 10 });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });
  const cardPreviewSrc = overrideImageUrl || getDefaultTemplatePreviewSrc(template);

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{ transformPerspective: 1000 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-md transition-shadow hover:shadow-xl"
    >
      <div
        className="relative h-36 overflow-hidden p-4 text-white flex flex-col justify-between"
        style={{
          background: `linear-gradient(135deg, ${template.palette.primary} 0%, ${template.palette.accent} 100%)`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cardPreviewSrc}
          alt={template.name}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-80 transition-all duration-700 group-hover:scale-110 group-hover:opacity-95"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />
        <MandalaSvg className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 text-white/15 transition-transform duration-700 group-hover:rotate-45" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm">
            {template.badge}
          </span>
          <div className="flex gap-1">
            {[
              template.palette.primary,
              template.palette.secondary,
              template.palette.accent,
            ].map((color) => (
              <span
                key={color}
                className="h-3 w-3 rounded-full border border-white/50"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/80">
            {template.defaultData.title}
          </p>
          <h3 className="truncate font-display text-2xl font-bold tracking-wide">
            {template.defaultData.partnerOneName &&
            template.defaultData.partnerTwoName
              ? `${template.defaultData.partnerOneName} & ${template.defaultData.partnerTwoName}`
              : template.defaultData.hostNames}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h4 className="font-royal text-sm font-bold text-[var(--text-primary)]">
            {template.name}
          </h4>
          <p className="mt-0.5 line-clamp-1 text-xs text-[var(--text-muted)]">
            {template.tagline}
          </p>
        </div>

        <div className="mt-3.5 flex items-center gap-2">
          <Link
            href={`/templates/${template.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
          >
            <Eye className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            Preview
          </Link>
          <Link
            href={`/dashboard/create?template=${template.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-2.5 py-2 text-xs font-semibold text-white transition hover:brightness-110"
          >
            Use
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function LandingContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [heroMouse, setHeroMouse] = useState({ x: 0, y: 0 });
  const [previewOverrides, setPreviewOverrides] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/templates/previews")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.previews) setPreviewOverrides(json.previews);
      })
      .catch(() => {});
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroMouse({ x: nx, y: ny });
  };

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.to(".hero-mandala-spin", {
        rotation: 360,
        duration: 38,
        repeat: -1,
        ease: "none",
      });

      // Continuous high-velocity floating animations
      gsap.to(".hero-float-card", {
        y: -18,
        duration: 2.0,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-float-img-1", {
        y: -22,
        rotation: -4,
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-float-img-2", {
        y: 20,
        rotation: 5,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-float-img-3", {
        y: -16,
        x: 10,
        duration: 2.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Multi-layer high-velocity hero scroll parallax
      gsap.to(".hero-parallax-fast", {
        y: -140,
        rotation: 32,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      });

      gsap.to(".hero-parallax-slow", {
        y: 110,
        rotation: -24,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      });

      gsap.to(".hero-text-parallax", {
        y: -48,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      });

      gsap.to(".hero-card-parallax", {
        y: -90,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      });

      // Section scroll-triggered reveals & scrubbed parallax
      gsap.utils.toArray<HTMLElement>(".landing-reveal").forEach((el) => {
        gsap.from(el, {
          y: 48,
          scale: 0.96,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.from(".timeline-step", {
        y: 46,
        scale: 0.94,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".timeline-grid",
          start: "top 84%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".feature-card", {
        y: 44,
        scale: 0.95,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".features-grid",
          start: "top 84%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.to(".cta-bg-parallax", {
        y: -45,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".cta-banner",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    },
    { scope: containerRef }
  );

  const filteredTemplates =
    selectedCategory === "all"
      ? TEMPLATE_REGISTRY
      : TEMPLATE_REGISTRY.filter((t) =>
          t.categories.includes(selectedCategory as never)
        );

  return (
    <div ref={containerRef} className="relative overflow-x-clip">
      <ScrollSectionTracker />

      {/* HERO SECTION */}
      <section
        id="hero"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setHeroMouse({ x: 0, y: 0 })}
        className="hero-section relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pt-20"
      >
        <MandalaSvg className="hero-mandala-spin hero-parallax-fast pointer-events-none absolute -right-40 -top-24 h-[520px] w-[520px] text-[var(--accent-gold)] opacity-15" />
        <MandalaSvg className="hero-parallax-slow pointer-events-none absolute -left-48 top-44 h-[380px] w-[380px] text-[var(--accent-royal)] opacity-10" />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="hero-text-parallax lg:col-span-7">
            <h1 className="hero-stagger font-display text-5xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
              Craft Royal{" "}
              <span className="text-gold-gradient italic">Nimantran</span> Links
              That Unfold Like Magic
            </h1>

            <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Design breathtaking, GSAP-animated digital invitations for Indian
              Weddings, Engagements, Haldi, Mehendi, Griha Pravesh &amp;
              Birthdays. Share one bespoke link and QR code on WhatsApp — with
              live countdowns, Maps, RSVPs, and family contacts.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/dashboard/create"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B1E24] via-[#A62630] to-[#C69214] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#8B1E24]/25 transition hover:scale-[1.02] hover:brightness-110"
              >
                Create Your Invitation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#templates"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
              >
                Explore Templates
              </Link>
            </div>

            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-6 text-xs font-medium text-[var(--text-muted)]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
                Instant Shareable URL &amp; QR
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
                Mobile-First for WhatsApp
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
                Live Countdown &amp; RSVP
              </span>
            </div>
          </div>

          {/* LIVE PREVIEW CARD + FLOATING WEDDING IMAGES */}
          <motion.div
            animate={{ x: heroMouse.x * 22, y: heroMouse.y * 22 }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            className="hero-card-parallax relative lg:col-span-5"
          >
            {/* Floating Wedding Image 1 (Top-Left) */}
            <motion.div
              animate={{ x: heroMouse.x * -28, y: heroMouse.y * -28 }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="hero-float-img-1 pointer-events-none absolute -left-6 -top-8 z-20 hidden h-28 w-24 overflow-hidden rounded-2xl border-2 border-[#E5C178] bg-white p-1 shadow-2xl sm:block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/wedding/bride-royal.jpg"
                alt="Indian Bride"
                className="h-full w-full rounded-xl object-cover"
              />
            </motion.div>

            {/* Floating Wedding Image 2 (Bottom-Right) */}
            <motion.div
              animate={{ x: heroMouse.x * 32, y: heroMouse.y * 32 }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="hero-float-img-2 pointer-events-none absolute -bottom-8 -right-4 z-20 hidden h-28 w-24 overflow-hidden rounded-2xl border-2 border-[#E5C178] bg-white p-1 shadow-2xl sm:block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/wedding/groom-royal.jpg"
                alt="Indian Groom"
                className="h-full w-full rounded-xl object-cover"
              />
            </motion.div>

            {/* Floating Wedding Medallion 3 (Top-Right) */}
            <motion.div
              animate={{ x: heroMouse.x * -36, y: heroMouse.y * 24 }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="hero-float-img-3 pointer-events-none absolute -right-5 top-12 z-20 hidden h-20 w-20 overflow-hidden rounded-full border-2 border-[#F1D382] shadow-xl md:block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/wedding/couple-royal-1.jpg"
                alt="Royal Couple"
                className="h-full w-full object-cover"
              />
            </motion.div>

            <div className="hero-float-card relative mx-auto max-w-sm rounded-[2rem] border-2 border-[var(--accent-gold)]/40 bg-gradient-to-b from-[#8B1E24] via-[#591118] to-[#23080B] p-7 text-center text-[#FFFBF2] shadow-2xl">
              <MandalaSvg className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 text-[#D4AF37]/15" />
              <div className="relative z-10 flex flex-col items-center">
                <span className="text-[10px] font-semibold tracking-[0.35em] text-[#F1D382] uppercase">
                  ॥ श्री गणेशाय नमः ॥
                </span>
                <p className="mt-3 text-xs tracking-[0.2em] text-amber-200/80 uppercase">
                  Shubh Vivah
                </p>
                <h2 className="mt-2 font-display text-4xl font-bold text-[#F5D98B]">
                  Aarav &amp; Ananya
                </h2>
                <p className="mt-2 text-xs text-amber-100/80">
                  18 February 2027 • Jaipur
                </p>

                <div className="mt-6 grid w-full grid-cols-4 gap-2 rounded-2xl border border-amber-300/20 bg-black/25 p-3 backdrop-blur-sm">
                  {[
                    { v: "62", l: "Days" },
                    { v: "14", l: "Hrs" },
                    { v: "35", l: "Min" },
                    { v: "19", l: "Sec" },
                  ].map((item) => (
                    <div key={item.l}>
                      <div className="font-royal text-lg font-bold text-[#F1D382]">
                        {item.v}
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-amber-100/70">
                        {item.l}
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  href="/invite/aarav-weds-ananya"
                  className="mt-6 flex w-full items-center justify-between rounded-xl bg-white/10 px-4 py-2.5 text-xs backdrop-blur-sm transition hover:bg-white/20"
                >
                  <span className="truncate text-amber-100">
                    /invite/aarav-weds-ananya
                  </span>
                  <QrCode className="h-4 w-4 shrink-0 text-[#F1D382]" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TEMPLATE SHOWCASE */}
      <section
        id="templates"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="landing-reveal flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-[var(--accent-royal)] uppercase">
                Curated Suites
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
                Animated Indian Templates
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#8B1E24] text-white shadow-sm"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--accent-gold)]"
                    }`}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {filteredTemplates.map((template) => (
              <TiltTemplateCard
                key={template.id}
                template={template}
                overrideImageUrl={previewOverrides[template.id]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* TEMPLATE HERO PREVIEWS (TOP 6, 3 PER ROW + VIEW ALL BUTTON) */}
      <section
        id="template-heroes"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="landing-reveal flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-[var(--accent-gold)] uppercase">
                First-Impression Showcase
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
                Template Hero Sections
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
                Move your cursor across any hero card to preview its interactive
                3D depth and spotlight sheen.
              </p>
            </div>

            <Link
              href="/templates"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-6 py-3 text-xs font-semibold text-white shadow-md transition hover:scale-105 hover:brightness-110"
            >
              View All Templates Hero ({TEMPLATE_REGISTRY.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TEMPLATE_REGISTRY.slice(0, 6).map((template, idx) => {
              const isBig = idx === 0;
              return (
                <TemplateHeroPreviewCard
                  key={template.id}
                  template={template}
                  overrideImageUrl={previewOverrides[template.id]}
                  featured={isBig}
                  className={isBig ? "lg:col-span-2 lg:row-span-2" : ""}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="landing-reveal text-center">
            <p className="text-xs font-bold tracking-[0.25em] text-[var(--accent-gold)] uppercase">
              Simple 4-Step Studio
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
              From Idea to WhatsApp in Minutes
            </h2>
          </div>

          <div className="timeline-grid mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="timeline-step relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--accent-royal)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-royal text-2xl font-bold text-[var(--accent-gold)]/50">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-royal text-lg font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="features-grid grid gap-8 md:grid-cols-3">
            {[
              {
                icon: CalendarHeart,
                title: "Live Reverse Countdown",
                desc: "Real-time Days, Hours, Minutes, and Seconds ticking down to your Muhurat or celebration.",
              },
              {
                icon: Smartphone,
                title: "One-Tap Maps, Call & WhatsApp",
                desc: "Guests can open Google Maps directions, call family hosts, or send wishes on WhatsApp in one tap.",
              },
              {
                icon: MessageCircleHeart,
                title: "Built-in RSVP & Blessings",
                desc: "Collect guest attendance counts and heartfelt blessings directly into your private dashboard.",
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="feature-card rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <Icon className="h-7 w-7 text-[var(--accent-gold)]" />
                  <h3 className="mt-4 font-royal text-lg font-bold text-[var(--text-primary)]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="cta-banner relative mt-16 flex flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl border border-[var(--accent-gold)]/40 bg-gradient-to-r from-[#8B1E24] via-[#6D1419] to-[#3B0B11] px-8 py-10 text-white md:flex-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/wedding/royal-mandap-bg.jpg"
              alt="Royal Mandap"
              className="cta-bg-parallax pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="relative z-10">
              <h3 className="font-display text-3xl font-bold sm:text-4xl">
                Ready to invite your loved ones in style?
              </h3>
              <p className="mt-2 text-sm text-amber-100/80">
                Create your first animated invitation for free and share it
                instantly.
              </p>
            </div>
            <Link
              href="/dashboard/create"
              className="relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E5C178] px-7 py-3.5 text-sm font-bold text-[#2A1810] shadow-lg transition hover:scale-105 hover:bg-[#f0d290]"
            >
              Start Designing
              <Share2 className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
