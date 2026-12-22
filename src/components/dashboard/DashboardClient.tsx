"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Plus,
  Edit3,
  ExternalLink,
  Copy,
  QrCode,
  Trash2,
  Eye,
  Heart,
  Calendar,
  Sparkles,
  Loader2,
  UserCog,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { formatEventDate, getInviteUrl } from "@/lib/utils";
import { getTemplateById } from "@/templates/registry";
import { QrModal } from "@/components/shared/QrModal";
import { ProfileSettingsModal } from "@/components/dashboard/ProfileSettingsModal";
import type { InvitationData } from "@/types/invitation";

export function DashboardClient({ userName }: { userName: string }) {
  const { data: session } = useSession();
  const [displayName, setDisplayName] = useState(userName);
  const [avatarUrl, setAvatarUrl] = useState<string>(session?.user?.image || "");
  const [profileOpen, setProfileOpen] = useState(false);
  const [invitations, setInvitations] = useState<InvitationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [qrTarget, setQrTarget] = useState<{
    slug: string;
    title: string;
    eventDate: string;
    occasionTitle: string;
  } | null>(null);

  useEffect(() => {
    if (session?.user?.image) setAvatarUrl(session.user.image);
    if (session?.user?.name) setDisplayName(session.user.name);
  }, [session?.user?.image, session?.user?.name]);

  const loadInvitations = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/invitations");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load");
      setInvitations(json.invitations || []);
    } catch {
      toast.error("Could not load your invitations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInvitations();
  }, []);

  const handleCopy = async (slug: string) => {
    await navigator.clipboard.writeText(getInviteUrl(slug));
    toast.success("Public invitation link copied!");
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This will also remove uploaded photos.`)) {
      return;
    }
    setDeletingId(id);
    try {
      const res = await fetch(`/api/invitations/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || "Delete failed");
      }
      setInvitations((prev) => prev.filter((item) => item._id !== id));
      toast.success("Invitation deleted");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={displayName}
              className="h-14 w-14 rounded-full border-2 border-[var(--accent-gold)] object-cover shadow-md"
            />
          ) : null}
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-[var(--accent-gold)] uppercase">
              Nimantrika Studio
            </p>
            <h1 className="mt-1 font-display text-4xl font-bold text-[var(--text-primary)]">
              Namaste, {displayName}
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Manage your digital invitations, track views &amp; likes, and share QR codes.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setProfileOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
          >
            <UserCog className="h-4 w-4 text-[var(--accent-gold)]" />
            Profile &amp; Password
          </button>
          <Link
            href="/dashboard/create"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B1E24]/25 transition hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            Create New Invitation
          </Link>
        </div>
      </div>

      {!loading && invitations.length > 0 && (
        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Invitations
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              {invitations.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Eye className="h-3.5 w-3.5 text-[var(--accent-gold)]" /> Total Views
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              {invitations.reduce((sum, item) => sum + (item.views ?? 0), 0)}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Heart className="h-3.5 w-3.5 text-rose-500" /> Total Likes
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              {invitations.reduce((sum, item) => sum + (item.likesCount ?? 0), 0)}
            </p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-64 animate-pulse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
            />
          ))}
        </div>
      ) : invitations.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--bg-secondary)] text-[var(--accent-royal)]">
            <Sparkles className="h-6 w-6" />
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-[var(--text-primary)]">
            No invitations yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">
            Pick a royal Indian template, add your event schedule and photos,
            and share your bespoke link with family and friends.
          </p>
          <Link
            href="/dashboard/create"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8B1E24] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            Create Your First Invitation
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {invitations.map((inv) => {
            const tpl = getTemplateById(inv.templateId);
            const displayCouple =
              inv.partnerOneName && inv.partnerTwoName
                ? `${inv.partnerOneName} & ${inv.partnerTwoName}`
                : inv.hostNames || inv.title;

            return (
              <div
                key={inv._id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm transition hover:shadow-lg"
              >
                <div
                  className="p-5 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${tpl.palette.primary}, ${tpl.palette.accent})`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                        inv.status === "published"
                          ? "bg-emerald-500/25 text-emerald-100"
                          : "bg-black/30 text-amber-100"
                      }`}
                    >
                      {inv.status}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-white/90">
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        {inv.views ?? 0}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Heart className="h-3.5 w-3.5 fill-rose-300 text-rose-200" />
                        {inv.likesCount ?? 0}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold truncate">
                    {displayCouple}
                  </h3>
                  <p className="text-xs text-white/80 truncate">{inv.title}</p>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-2 text-xs text-[var(--text-muted)]">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                      <span>{formatEventDate(inv.mainEventDate)}</span>
                    </div>
                    <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                      /invite/{inv.slug}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-5 gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                    <Link
                      href={`/dashboard/edit/${inv._id}`}
                      title="Edit"
                      className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] py-2 text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Link>

                    <Link
                      href={`/invite/${inv.slug}`}
                      target="_blank"
                      title="Preview"
                      className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] py-2 text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleCopy(inv.slug)}
                      title="Copy Link"
                      className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] py-2 text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
                    >
                      <Copy className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setQrTarget({
                          slug: inv.slug,
                          title: displayCouple,
                          eventDate: formatEventDate(inv.mainEventDate),
                          occasionTitle: inv.title,
                        })
                      }
                      title="View QR Code"
                      className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] py-2 text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
                    >
                      <QrCode className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      disabled={deletingId === inv._id}
                      onClick={() =>
                        inv._id && handleDelete(inv._id, displayCouple)
                      }
                      title="Delete"
                      className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] py-2 text-red-500 transition hover:bg-red-500/10 disabled:opacity-50"
                    >
                      {deletingId === inv._id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ProfileSettingsModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        onProfileUpdated={(p) => {
          setDisplayName(p.name);
          setAvatarUrl(p.image);
        }}
      />

      {qrTarget && (
        <QrModal
          slug={qrTarget.slug}
          title={qrTarget.title}
          eventDate={qrTarget.eventDate}
          occasionTitle={qrTarget.occasionTitle}
          open={Boolean(qrTarget)}
          onClose={() => setQrTarget(null)}
        />
      )}
    </div>
  );
}
