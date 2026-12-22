"use client";

import { useRef, useState } from "react";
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

function TiltTemplateCard({ template }: { template: TemplateMetadata }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 10, rotateY: x * 10 });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{ transformPerspective: 1000 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-lg transition-shadow hover:shadow-2xl"
    >
      <div
        className="relative h-56 overflow-hidden p-6 text-white flex flex-col justify-between"
        style={{
          background: `linear-gradient(135deg, ${template.palette.primary} 0%, ${template.palette.accent} 100%)`,
        }}
      >
        <MandalaSvg className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 text-white/15 transition-transform duration-700 group-hover:rotate-45" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
            {template.badge}
          </span>
          <div className="flex gap-1.5">
            {[
              template.palette.primary,
              template.palette.secondary,
              template.palette.accent,
            ].map((color) => (
              <span
                key={color}
                className="h-3.5 w-3.5 rounded-full border border-white/50"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.2em] text-white/80">
            {template.defaultData.title}
          </p>
          <h3 className="font-display text-3xl font-bold tracking-wide">
            {template.defaultData.partnerOneName &&
            template.defaultData.partnerTwoName
              ? `${template.defaultData.partnerOneName} & ${template.defaultData.partnerTwoName}`
              : template.defaultData.hostNames}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between">
            <h4 className="font-royal text-lg font-bold text-[var(--text-primary)]">
              {template.name}
            </h4>
          </div>
          <p className="mt-1 text-xs font-medium text-[var(--accent-gold)]">
            {template.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {template.description}
          </p>
        </div>

        <div className="mt-6 flex items-center gap-2.5">
          <Link
            href={`/templates/${template.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
          >
            <Eye className="h-4 w-4 text-[var(--accent-gold)]" />
            Preview
          </Link>
          <Link
            href={`/dashboard/create?template=${template.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-3 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Use
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function LandingContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.to(".hero-mandala-spin", {
        rotation: 360,
        duration: 70,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-float-card", {
        y: -12,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.from(".timeline-step", {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".timeline-grid",
          start: "top 80%",
          once: true,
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
    <div ref={containerRef} className="relative overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <MandalaSvg className="hero-mandala-spin pointer-events-none absolute -right-40 -top-24 h-[520px] w-[520px] text-[var(--accent-gold)] opacity-15" />
        <MandalaSvg className="pointer-events-none absolute -left-48 top-44 h-[380px] w-[380px] text-[var(--accent-royal)] opacity-10" />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-1.5 text-xs font-semibold tracking-wider text-[var(--accent-royal)] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              India&apos;s Animated Digital Invitation Studio
            </div>

            <h1 className="hero-stagger mt-6 font-display text-5xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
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

          {/* LIVE PREVIEW CARD */}
          <div className="lg:col-span-5">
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
          </div>
        </div>
      </section>

      {/* TEMPLATE SHOWCASE */}
      <section
        id="templates"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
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
              <TiltTemplateCard key={template.id} template={template} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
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
          <div className="grid gap-8 md:grid-cols-3">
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
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7"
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

          <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[var(--accent-gold)]/40 bg-gradient-to-r from-[#8B1E24] via-[#6D1419] to-[#3B0B11] px-8 py-10 text-white md:flex-row">
            <div>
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
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E5C178] px-7 py-3.5 text-sm font-bold text-[#2A1810] shadow-lg transition hover:bg-[#f0d290]"
            >
              Start Designing
              <Share2 className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border-subtle)] py-8 text-center text-xs text-[var(--text-muted)]">
        <p>
          © 2026 Nimantrika (निमंत्रिका). Crafted with love for Indian
          celebrations.
        </p>
      </footer>
    </div>
  );
}
