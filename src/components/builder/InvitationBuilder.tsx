"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Monitor,
  Smartphone,
  Save,
  Globe,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
  Users,
  Eye,
  EyeOff,
} from "lucide-react";
import Link from "next/link";
import { TEMPLATE_REGISTRY, getTemplateById } from "@/templates/registry";
import { InvitationRenderer } from "@/templates/InvitationRenderer";
import { buildCoupleSlug, generateUniqueCode, slugify } from "@/lib/utils";
import {
  CloudinaryUploader,
  MediaThumbnail,
} from "@/components/builder/CloudinaryUploader";
import type {
  InvitationCategory,
  InvitationData,
  RsvpData,
  TemplateId,
  ThemePreference,
} from "@/types/invitation";

interface InvitationBuilderProps {
  initialData?: InvitationData;
  initialTemplateId?: TemplateId;
  rsvps?: RsvpData[];
  mode: "create" | "edit";
}

const STEPS = [
  { id: 0, label: "Template" },
  { id: 1, label: "Couple / Host" },
  { id: 2, label: "Schedule" },
  { id: 3, label: "Venue & Contacts" },
  { id: 4, label: "Photos" },
  { id: 5, label: "Slug & Publish" },
];

export function InvitationBuilder({
  initialData,
  initialTemplateId = "royal-marigold",
  rsvps = [],
  mode,
}: InvitationBuilderProps) {
  const router = useRouter();
  const baseTemplate = getTemplateById(
    initialData?.templateId || initialTemplateId
  );

  const [uniqueCode, setUniqueCode] = useState(() => generateUniqueCode(6));
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(
    mode === "edit"
  );

  const [formData, setFormData] = useState<InvitationData>(() => {
    if (initialData) {
      let localDateTime = "2027-02-18T19:00";
      if (initialData.mainEventDate) {
        const d = new Date(initialData.mainEventDate);
        if (!Number.isNaN(d.getTime())) {
          const pad = (n: number) => String(n).padStart(2, "0");
          localDateTime = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
            d.getDate()
          )}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
        }
      }
      return {
        ...initialData,
        mainEventDate: localDateTime,
      };
    }
    return {
      ...baseTemplate.defaultData,
      slug: buildCoupleSlug(
        baseTemplate.defaultData.partnerOneName,
        baseTemplate.defaultData.partnerTwoName,
        baseTemplate.defaultData.hostNames,
        baseTemplate.defaultData.title,
        "2027-02-18T19:00",
        uniqueCode
      ),
      status: "draft",
      mainEventDate: "2027-02-18T19:00",
    };
  });

  const [activeStep, setActiveStep] = useState(0);
  const [mobilePane, setMobilePane] = useState<"form" | "preview">("form");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">(
    "mobile"
  );
  const [saving, setSaving] = useState(false);
  const [slugStatus, setSlugStatus] = useState<{
    checking: boolean;
    available: boolean;
    reason?: string;
  }>({ checking: false, available: true });
  const [showRsvps, setShowRsvps] = useState(false);

  useEffect(() => {
    const clean = slugify(formData.slug);
    if (!clean || clean.length < 3) {
      setSlugStatus({
        checking: false,
        available: false,
        reason: "Slug must be at least 3 characters",
      });
      return;
    }

    const timer = setTimeout(async () => {
      setSlugStatus((s) => ({ ...s, checking: true }));
      try {
        const params = new URLSearchParams({ slug: clean });
        if (formData._id) params.set("excludeId", formData._id);
        const res = await fetch(`/api/invitations/check-slug?${params}`);
        const json = await res.json();
        setSlugStatus({
          checking: false,
          available: Boolean(json.available),
          reason: json.reason,
        });
      } catch {
        setSlugStatus({ checking: false, available: true });
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [formData.slug, formData._id]);

  const handleTemplateSelect = (templateId: TemplateId) => {
    const tpl = getTemplateById(templateId);
    setFormData((prev) => ({
      ...prev,
      templateId,
      category: prev.category || tpl.defaultData.category,
    }));
  };

  const handleSave = async (targetStatus: "draft" | "published") => {
    setSaving(true);
    try {
      const payload = {
        ...formData,
        slug: slugify(formData.slug),
        status: targetStatus,
        mainEventDate: new Date(formData.mainEventDate).toISOString(),
      };

      const endpoint =
        mode === "edit" && formData._id
          ? `/api/invitations/${formData._id}`
          : "/api/invitations";
      const method = mode === "edit" ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Failed to save invitation");
      }

      toast.success(
        targetStatus === "published"
          ? "Invitation published! Ready to share."
          : "Draft saved!"
      );

      if (mode === "create" && json.invitation?._id) {
        router.push(`/dashboard/edit/${json.invitation._id}`);
      } else {
        router.refresh();
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4.5rem)] flex-col lg:flex-row">
      {/* MOBILE PANE SWITCHER (FORM / LIVE PREVIEW) */}
      <div className="sticky top-[4.1rem] z-30 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div className="grid w-full grid-cols-2 gap-1.5 rounded-xl bg-[var(--bg-secondary)] p-1">
          <button
            type="button"
            onClick={() => setMobilePane("form")}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mobilePane === "form"
                ? "bg-[#8B1E24] text-white shadow-sm"
                : "text-[var(--text-muted)]"
            }`}
          >
            Edit Details
          </button>
          <button
            type="button"
            onClick={() => setMobilePane("preview")}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mobilePane === "preview"
                ? "bg-[#8B1E24] text-white shadow-sm"
                : "text-[var(--text-muted)]"
            }`}
          >
            Live Preview
          </button>
        </div>
      </div>

      {/* LEFT PANEL: STEPPED FORM */}
      <div
        className={`w-full border-r border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 pb-24 sm:p-6 lg:w-[48%] lg:overflow-y-auto lg:pb-6 lg:max-h-[calc(100vh-4.5rem)] ${
          mobilePane === "form" ? "block" : "hidden lg:block"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg border border-[var(--border-subtle)] p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="min-w-0">
              <h1 className="font-royal text-base font-bold sm:text-lg">
                {mode === "edit" ? "Edit Invitation" : "Create Invitation"}
              </h1>
              <p className="truncate text-xs text-[var(--text-muted)]">
                /invite/{slugify(formData.slug)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {mode === "edit" && (
              <button
                type="button"
                onClick={() => setShowRsvps((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold"
              >
                <Users className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                RSVPs ({rsvps.length})
              </button>
            )}
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave("draft")}
              className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-semibold transition hover:border-[var(--accent-gold)] sm:inline-flex"
            >
              <Save className="h-3.5 w-3.5" />
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave("published")}
              className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:brightness-110 sm:inline-flex"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Globe className="h-3.5 w-3.5" />
              )}
              Publish
            </button>
          </div>
        </div>

        {/* RSVP Drawer */}
        {showRsvps && (
          <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
            <h3 className="font-royal text-sm font-bold">
              Guest RSVPs &amp; Blessings ({rsvps.length})
            </h3>
            {rsvps.length === 0 ? (
              <p className="mt-2 text-xs text-[var(--text-muted)]">
                No RSVPs received yet.
              </p>
            ) : (
              <div className="mt-3 max-h-48 space-y-2 overflow-y-auto">
                {rsvps.map((r) => (
                  <div
                    key={r._id}
                    className="rounded-xl border border-[var(--border-subtle)] p-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span>
                        {r.guestName} ({r.guestCount} guests)
                      </span>
                      <span className="uppercase text-[var(--accent-gold)]">
                        {r.attending}
                      </span>
                    </div>
                    {r.message && (
                      <p className="mt-1 italic text-[var(--text-muted)]">
                        &ldquo;{r.message}&rdquo;
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step Tabs (Horizontally scrollable on mobile) */}
        <div className="mt-4 flex gap-1.5 overflow-x-auto pb-1.5 sm:flex-wrap sm:overflow-visible">
          {STEPS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveStep(s.id)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                activeStep === s.id
                  ? "bg-[#8B1E24] text-white"
                  : "bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {s.id + 1}. {s.label}
            </button>
          ))}
        </div>

        {/* STEP 0: TEMPLATE & CATEGORY */}
        {activeStep === 0 && (
          <div className="mt-6 space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Event Category
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    category: e.target.value as InvitationCategory,
                  }))
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm"
              >
                <option value="wedding">Wedding (Vivah)</option>
                <option value="engagement">Engagement (Sagai)</option>
                <option value="reception">Reception</option>
                <option value="haldi">Haldi &amp; Mehendi</option>
                <option value="housewarming">Housewarming (Griha Pravesh)</option>
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="other">Other Celebration</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Choose Theme Template
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                {TEMPLATE_REGISTRY.map((tpl) => {
                  const selected = formData.templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleTemplateSelect(tpl.id)}
                      className={`rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-[#8B1E24] bg-[#8B1E24]/5 ring-2 ring-[#8B1E24]/30"
                          : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-royal text-sm font-bold">
                          {tpl.name}
                        </span>
                        <span
                          className="h-4 w-4 rounded-full"
                          style={{ backgroundColor: tpl.palette.primary }}
                        />
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {tpl.tagline}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: COUPLE / HOST DETAILS */}
        {activeStep === 1 && (
          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Invitation Heading / Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setFormData((p) => ({
                    ...p,
                    title,
                    ...(mode === "create" && !slugManuallyEdited
                      ? {
                          slug: buildCoupleSlug(
                            p.partnerOneName,
                            p.partnerTwoName,
                            p.hostNames,
                            title,
                            p.mainEventDate,
                            uniqueCode
                          ),
                        }
                      : {}),
                  }));
                }}
                placeholder="e.g. Shubh Vivah / Griha Pravesh"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Partner 1 / Groom / Bride
                </label>
                <input
                  type="text"
                  value={formData.partnerOneName || ""}
                  onChange={(e) => {
                    const partnerOneName = e.target.value;
                    setFormData((p) => ({
                      ...p,
                      partnerOneName,
                      ...(mode === "create" && !slugManuallyEdited
                        ? {
                            slug: buildCoupleSlug(
                              partnerOneName,
                              p.partnerTwoName,
                              p.hostNames,
                              p.title,
                              p.mainEventDate,
                              uniqueCode
                            ),
                          }
                        : {}),
                    }));
                  }}
                  placeholder="e.g. Nitin"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Partner 2 (Optional)
                </label>
                <input
                  type="text"
                  value={formData.partnerTwoName || ""}
                  onChange={(e) => {
                    const partnerTwoName = e.target.value;
                    setFormData((p) => ({
                      ...p,
                      partnerTwoName,
                      ...(mode === "create" && !slugManuallyEdited
                        ? {
                            slug: buildCoupleSlug(
                              p.partnerOneName,
                              partnerTwoName,
                              p.hostNames,
                              p.title,
                              p.mainEventDate,
                              uniqueCode
                            ),
                          }
                        : {}),
                    }));
                  }}
                  placeholder="e.g. Babita"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Host Family / Host Name(s)
              </label>
              <input
                type="text"
                value={formData.hostNames || ""}
                onChange={(e) => {
                  const hostNames = e.target.value;
                  setFormData((p) => ({
                    ...p,
                    hostNames,
                    ...(mode === "create" && !slugManuallyEdited
                      ? {
                          slug: buildCoupleSlug(
                            p.partnerOneName,
                            p.partnerTwoName,
                            hostNames,
                            p.title,
                            p.mainEventDate,
                            uniqueCode
                          ),
                        }
                      : {}),
                  }));
                }}
                placeholder="e.g. Sharma & Kapoor Families"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Parents &amp; Elders Line
              </label>
              <textarea
                rows={2}
                value={formData.parentsInfo || ""}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, parentsInfo: e.target.value }))
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Welcome Message
              </label>
              <textarea
                rows={3}
                value={formData.welcomeMessage || ""}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, welcomeMessage: e.target.value }))
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm"
              />
            </div>
          </div>
        )}

        {/* STEP 2: DATE & SUB-EVENTS */}
        {activeStep === 2 && (
          <div className="mt-6 space-y-5">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Main Event Date &amp; Time (For Live Countdown) *
              </label>
              <input
                type="datetime-local"
                value={formData.mainEventDate}
                onChange={(e) => {
                  const mainEventDate = e.target.value;
                  setFormData((p) => ({
                    ...p,
                    mainEventDate,
                    ...(mode === "create" && !slugManuallyEdited
                      ? {
                          slug: buildCoupleSlug(
                            p.partnerOneName,
                            p.partnerTwoName,
                            p.hostNames,
                            p.title,
                            mainEventDate,
                            uniqueCode
                          ),
                        }
                      : {}),
                  }));
                }}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Ceremonies / Sub-Events ({formData.events.length})
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((p) => ({
                      ...p,
                      events: [
                        ...p.events,
                        {
                          title: "New Ceremony",
                          date: "18 Feb 2027",
                          time: "7:00 PM",
                          venue: p.venue.name,
                          dressCode: "",
                          enabled: true,
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-[#8B1E24] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Event
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { title: "Haldi Ceremony", time: "10:30 AM", dressCode: "Yellow & Marigold" },
                  { title: "Mehendi", time: "4:00 PM", dressCode: "Pastel Green" },
                  { title: "Sangeet Night", time: "7:30 PM", dressCode: "Indo-Western Glam" },
                  { title: "Wedding / Muhurat", time: "11:15 AM", dressCode: "Traditional Ethnic" },
                  { title: "Grand Reception", time: "7:00 PM", dressCode: "Evening Royal" },
                ].map((preset) => (
                  <button
                    key={preset.title}
                    type="button"
                    onClick={() =>
                      setFormData((p) => ({
                        ...p,
                        events: [
                          ...p.events,
                          {
                            title: preset.title,
                            date: "18 Feb 2027",
                            time: preset.time,
                            venue: p.venue.name,
                            dressCode: preset.dressCode,
                            enabled: true,
                          },
                        ],
                      }))
                    }
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] transition hover:border-[#D4AF37] hover:text-[var(--text-primary)]"
                  >
                    + {preset.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {formData.events.map((ev, idx) => {
                const isEnabled = ev.enabled !== false;
                return (
                <div
                  key={idx}
                  className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-2.5 transition ${
                    isEnabled ? "" : "opacity-55"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={ev.title}
                      onChange={(e) => {
                        const next = [...formData.events];
                        next[idx] = { ...ev, title: e.target.value };
                        setFormData((p) => ({ ...p, events: next }));
                      }}
                      placeholder="Ceremony Name"
                      className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-transparent px-3 py-1.5 text-sm font-semibold"
                    />
                    <button
                      type="button"
                      title={isEnabled ? "Visible in invitation" : "Hidden in invitation"}
                      onClick={() => {
                        const next = [...formData.events];
                        next[idx] = { ...ev, enabled: !isEnabled };
                        setFormData((p) => ({ ...p, events: next }));
                      }}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold ${
                        isEnabled
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : "bg-slate-500/15 text-[var(--text-muted)]"
                      }`}
                    >
                      {isEnabled ? (
                        <>
                          <Eye className="h-3.5 w-3.5" /> Show
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3.5 w-3.5" /> Hidden
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((p) => ({
                          ...p,
                          events: p.events.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-red-500 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={ev.date}
                      onChange={(e) => {
                        const next = [...formData.events];
                        next[idx] = { ...ev, date: e.target.value };
                        setFormData((p) => ({ ...p, events: next }));
                      }}
                      placeholder="Date"
                      className="rounded-lg border border-[var(--border-subtle)] bg-transparent px-3 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={ev.time}
                      onChange={(e) => {
                        const next = [...formData.events];
                        next[idx] = { ...ev, time: e.target.value };
                        setFormData((p) => ({ ...p, events: next }));
                      }}
                      placeholder="Time"
                      className="rounded-lg border border-[var(--border-subtle)] bg-transparent px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={ev.venue}
                      onChange={(e) => {
                        const next = [...formData.events];
                        next[idx] = { ...ev, venue: e.target.value };
                        setFormData((p) => ({ ...p, events: next }));
                      }}
                      placeholder="Venue"
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-transparent px-3 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={ev.dressCode || ""}
                      onChange={(e) => {
                        const next = [...formData.events];
                        next[idx] = { ...ev, dressCode: e.target.value };
                        setFormData((p) => ({ ...p, events: next }));
                      }}
                      placeholder="Dress Code (Optional)"
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-transparent px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: VENUE & CONTACTS */}
        {activeStep === 3 && (
          <div className="mt-6 space-y-5">
            <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Main Venue
              </h3>
              <input
                type="text"
                value={formData.venue.name}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    venue: { ...p.venue, name: e.target.value },
                  }))
                }
                placeholder="Venue Name"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-transparent px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                value={formData.venue.address}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    venue: { ...p.venue, address: e.target.value },
                  }))
                }
                placeholder="Street Address"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-transparent px-3.5 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={formData.venue.city}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      venue: { ...p.venue, city: e.target.value },
                    }))
                  }
                  placeholder="City"
                  className="rounded-xl border border-[var(--border-subtle)] bg-transparent px-3.5 py-2 text-sm"
                />
                <input
                  type="url"
                  value={formData.venue.mapUrl || ""}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      venue: { ...p.venue, mapUrl: e.target.value },
                    }))
                  }
                  placeholder="Google Maps URL"
                  className="rounded-xl border border-[var(--border-subtle)] bg-transparent px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Contact Persons
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((p) => ({
                      ...p,
                      contacts: [
                        ...p.contacts,
                        { name: "", relation: "Host", phone: "+91" },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-[#8B1E24] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Contact
                </button>
              </div>

              {formData.contacts.map((c, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-3 gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3"
                >
                  <input
                    type="text"
                    value={c.name}
                    onChange={(e) => {
                      const next = [...formData.contacts];
                      next[idx] = { ...c, name: e.target.value };
                      setFormData((p) => ({ ...p, contacts: next }));
                    }}
                    placeholder="Name"
                    className="rounded-lg border border-[var(--border-subtle)] bg-transparent px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    value={c.relation}
                    onChange={(e) => {
                      const next = [...formData.contacts];
                      next[idx] = { ...c, relation: e.target.value };
                      setFormData((p) => ({ ...p, contacts: next }));
                    }}
                    placeholder="Relation"
                    className="rounded-lg border border-[var(--border-subtle)] bg-transparent px-2.5 py-1.5 text-xs"
                  />
                  <div className="flex gap-1">
                    <input
                      type="tel"
                      value={c.phone}
                      onChange={(e) => {
                        const next = [...formData.contacts];
                        next[idx] = { ...c, phone: e.target.value };
                        setFormData((p) => ({ ...p, contacts: next }));
                      }}
                      placeholder="+91..."
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-transparent px-2.5 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((p) => ({
                          ...p,
                          contacts: p.contacts.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-red-500 p-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: MEDIA UPLOADS */}
        {activeStep === 4 && (
          <div className="mt-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Groom / Partner 1 (Single Photo)
                </h3>
                <CloudinaryUploader
                  label="Upload Groom Photo"
                  onUploaded={(asset) =>
                    setFormData((p) => ({ ...p, partnerOneImage: asset }))
                  }
                />
                {formData.partnerOneImage?.url && (
                  <div className="mt-3 w-28">
                    <MediaThumbnail
                      asset={formData.partnerOneImage}
                      onRemove={() =>
                        setFormData((p) => ({
                          ...p,
                          partnerOneImage: undefined,
                        }))
                      }
                    />
                  </div>
                )}
              </div>

              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Bride / Partner 2 (Single Photo)
                </h3>
                <CloudinaryUploader
                  label="Upload Bride Photo"
                  onUploaded={(asset) =>
                    setFormData((p) => ({ ...p, partnerTwoImage: asset }))
                  }
                />
                {formData.partnerTwoImage?.url && (
                  <div className="mt-3 w-28">
                    <MediaThumbnail
                      asset={formData.partnerTwoImage}
                      onRemove={() =>
                        setFormData((p) => ({
                          ...p,
                          partnerTwoImage: undefined,
                        }))
                      }
                    />
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Couple / Hero Cover Photo
              </h3>
              <CloudinaryUploader
                label="Upload Hero Photo (Cloudinary)"
                onUploaded={(asset) =>
                  setFormData((p) => ({ ...p, heroImage: asset }))
                }
              />
              {formData.heroImage?.url && (
                <div className="mt-3 w-32">
                  <MediaThumbnail
                    asset={formData.heroImage}
                    onRemove={() =>
                      setFormData((p) => ({ ...p, heroImage: undefined }))
                    }
                  />
                </div>
              )}
            </div>

            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Gallery Photos ({formData.galleryImages.length}/6 max)
              </h3>
              <CloudinaryUploader
                label={
                  formData.galleryImages.length >= 6
                    ? "Maximum 6 Photos Reached"
                    : "Upload Gallery Photos (Max 6)"
                }
                multiple
                onUploaded={(asset) =>
                  setFormData((p) => {
                    if (p.galleryImages.length >= 6) return p;
                    return {
                      ...p,
                      galleryImages: [...p.galleryImages, asset].slice(0, 6),
                    };
                  })
                }
              />
              <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {formData.galleryImages.map((img, idx) => (
                  <MediaThumbnail
                    key={img.publicId || idx}
                    asset={img}
                    onRemove={() =>
                      setFormData((p) => ({
                        ...p,
                        galleryImages: p.galleryImages.filter(
                          (_, i) => i !== idx
                        ),
                      }))
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: SLUG & EXTRAS */}
        {activeStep === 5 && (
          <div className="mt-6 space-y-4">
            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Custom Public URL Slug
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const nextCode = generateUniqueCode(6);
                    setUniqueCode(nextCode);
                    setSlugManuallyEdited(false);
                    setFormData((p) => ({
                      ...p,
                      slug: buildCoupleSlug(
                        p.partnerOneName,
                        p.partnerTwoName,
                        p.hostNames,
                        p.title,
                        p.mainEventDate,
                        nextCode
                      ),
                    }));
                  }}
                  className="text-[11px] font-semibold text-[#8B1E24] hover:underline dark:text-[#E5C178]"
                >
                  Generate from Names
                </button>
              </div>
              <div className="flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2">
                <span className="text-xs text-[var(--text-muted)]">
                  /invite/
                </span>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => {
                    setSlugManuallyEdited(true);
                    setFormData((p) => ({
                      ...p,
                      slug: slugify(e.target.value),
                    }));
                  }}
                  className="ml-1 flex-1 bg-transparent text-sm font-medium outline-none"
                />
                {slugStatus.checking ? (
                  <Loader2 className="h-4 w-4 animate-spin text-[var(--text-muted)]" />
                ) : slugStatus.available ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-500" />
                )}
              </div>
              {slugStatus.reason && (
                <p className="mt-1 text-xs text-red-500">{slugStatus.reason}</p>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Wedding / Event Hashtag
                </label>
                <input
                  type="text"
                  value={formData.hashtag || ""}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, hashtag: e.target.value }))
                  }
                  placeholder="#AaravKiAnanya"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Theme Preference
                </label>
                <select
                  value={formData.themePreference}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      themePreference: e.target.value as ThemePreference,
                    }))
                  }
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-sm"
                >
                  <option value="auto">Auto (Visitor System)</option>
                  <option value="light">Light Royal Ivory</option>
                  <option value="dark">Dark Obsidian Gold</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Special Note (Optional)
              </label>
              <input
                type="text"
                value={formData.specialNote || ""}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, specialNote: e.target.value }))
                }
                placeholder="No boxed gifts please..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-sm"
              />
            </div>

            <div className="space-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Wedding Sections to Display (All Templates)
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {(
                  [
                    { key: "showEvents", label: "Ceremonies Timeline (Haldi / Sangeet / Reception)" },
                    { key: "showCouple", label: "Couple & Family Blessings" },
                    { key: "showVenue", label: "Venue & Map Section" },
                    { key: "showContacts", label: "Family Contacts Section" },
                    { key: "showGallery", label: "Photo Gallery Section" },
                  ] as const
                ).map((sec) => {
                  const checked = formData.sectionSettings?.[sec.key] !== false;
                  return (
                    <label
                      key={sec.key}
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium"
                    >
                      <span>{sec.label}</span>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            sectionSettings: {
                              ...p.sectionSettings,
                              [sec.key]: e.target.checked,
                            },
                          }))
                        }
                        className="h-4 w-4 accent-[#8B1E24]"
                      />
                    </label>
                  );
                })}
              </div>
            </div>

            <label className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
              <span className="text-sm font-medium">
                Enable Guest RSVP &amp; Blessings Form
              </span>
              <input
                type="checkbox"
                checked={formData.rsvpEnabled}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, rsvpEnabled: e.target.checked }))
                }
                className="h-4 w-4 accent-[#8B1E24]"
              />
            </label>
          </div>
        )}

        {/* Step Next/Prev Navigation */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            disabled={activeStep === 0}
            onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
            className="rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold disabled:opacity-40"
          >
            Previous Step
          </button>
          <span className="text-xs text-[var(--text-muted)]">
            Step {activeStep + 1} of {STEPS.length}
          </span>
          <button
            type="button"
            disabled={activeStep === STEPS.length - 1}
            onClick={() =>
              setActiveStep((s) => Math.min(STEPS.length - 1, s + 1))
            }
            className="rounded-xl bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold disabled:opacity-40"
          >
            Next Step
          </button>
        </div>
      </div>

      {/* MOBILE STICKY BOTTOM SAVE / PUBLISH BAR */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/95 px-4 py-3 backdrop-blur-md sm:hidden">
        <button
          type="button"
          disabled={saving}
          onClick={() => handleSave("draft")}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] py-2.5 text-xs font-semibold"
        >
          <Save className="h-3.5 w-3.5" />
          Save Draft
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={() => handleSave("published")}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B1E24] to-[#B83243] py-2.5 text-xs font-semibold text-white shadow-md"
        >
          {saving ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Globe className="h-3.5 w-3.5" />
          )}
          Publish
        </button>
      </div>

      {/* RIGHT PANEL: LIVE PREVIEW */}
      <div
        className={`flex-1 flex-col bg-[var(--bg-secondary)]/60 ${
          mobilePane === "preview" ? "flex" : "hidden lg:flex"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Live Interactive Preview
          </span>
          <div className="hidden items-center gap-1 rounded-lg border border-[var(--border-subtle)] p-1 lg:flex">
            <button
              type="button"
              onClick={() => setPreviewDevice("mobile")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                previewDevice === "mobile"
                  ? "bg-[#8B1E24] text-white"
                  : "text-[var(--text-muted)]"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice("desktop")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                previewDevice === "desktop"
                  ? "bg-[#8B1E24] text-white"
                  : "text-[var(--text-muted)]"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-start justify-center overflow-y-auto p-3 pb-24 sm:p-4 lg:max-h-[calc(100vh-8rem)] lg:pb-4">
          <div
            className={`overflow-hidden rounded-3xl border border-[var(--border-subtle)] shadow-2xl transition-all duration-300 ${
              previewDevice === "mobile" ? "w-full max-w-[390px]" : "w-full"
            }`}
          >
            <InvitationRenderer data={formData} isPreview />
          </div>
        </div>
      </div>
    </div>
  );
}
