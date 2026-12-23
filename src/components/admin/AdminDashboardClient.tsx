"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { toast } from "sonner";
import {
  ShieldCheck,
  Users,
  FileText,
  Eye,
  Heart,
  MessageSquareHeart,
  LogOut,
  RefreshCw,
  Search,
  ExternalLink,
  Trash2,
  Loader2,
  User as UserIcon,
  Sparkles,
  LayoutGrid,
  Calendar,
  Globe,
  Menu,
  X,
  ChevronRight,
  Image as ImageIcon,
  RotateCcw,
} from "lucide-react";
import { SignOutConfirmModal } from "@/components/shared/SignOutConfirmModal";
import { CloudinaryUploader } from "@/components/builder/CloudinaryUploader";
import { TEMPLATE_REGISTRY } from "@/templates/registry";
import { getDefaultTemplatePreviewSrc } from "@/components/landing/TemplateHeroPreviewCard";
import { formatEventDate } from "@/lib/utils";

interface UserTemplateRecord {
  _id: string;
  slug: string;
  templateId: string;
  category: string;
  status: string;
  title: string;
  displayCouple: string;
  views: number;
  likesCount: number;
  createdAt: string;
}

interface AdminUserRecord {
  _id: string;
  name: string;
  email: string;
  image: string;
  provider: string;
  createdAt: string;
  totalViews: number;
  totalLikes: number;
  invitations: UserTemplateRecord[];
}

interface AdminInvitationRecord extends UserTemplateRecord {
  mainEventDate: string;
  ownerName: string;
  ownerEmail: string;
}

interface AdminOverviewData {
  adminEmail: string;
  stats: {
    totalUsers: number;
    totalInvitations: number;
    publishedInvitations: number;
    draftInvitations: number;
    totalViews: number;
    totalLikes: number;
    totalRsvps: number;
  };
  users: AdminUserRecord[];
  invitations: AdminInvitationRecord[];
  templateBreakdown: { templateId: string; count: number }[];
}

type AdminSection = "overview" | "users" | "invitations" | "previews";

export function AdminDashboardClient({
  adminEmail,
}: {
  adminEmail: string;
}) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [activeSection, setActiveSection] = useState<AdminSection>("users");
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [selectedInvId, setSelectedInvId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [signOutOpen, setSignOutOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [templatePreviews, setTemplatePreviews] = useState<
    Record<string, { url: string; publicId?: string }>
  >({});
  const [selectedTemplateId, setSelectedTemplateId] = useState(
    TEMPLATE_REGISTRY[0]?.id || "wedify-editorial"
  );
  const [previewInputUrl, setPreviewInputUrl] = useState("");
  const [savingPreview, setSavingPreview] = useState(false);

  const fetchOverview = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview");
      const json: AdminOverviewData & { error?: string } = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load admin data");
      setData(json);
      if (json.users.length > 0 && !selectedUserId) {
        setSelectedUserId(json.users[0]._id);
      }
      if (json.invitations.length > 0 && !selectedInvId) {
        setSelectedInvId(json.invitations[0]._id);
      }
      const prevRes = await fetch("/api/admin/templates/previews");
      if (prevRes.ok) {
        const prevJson = await prevRes.json();
        setTemplatePreviews(prevJson.previews || {});
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  const handleToggleStatus = async (inv: AdminInvitationRecord) => {
    const nextStatus = inv.status === "published" ? "draft" : "published";
    setBusyId(inv._id);
    try {
      const res = await fetch(`/api/admin/invitations/${inv._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      toast.success(`Updated status to ${nextStatus}`);
      await fetchOverview();
    } catch {
      toast.error("Could not update status");
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteInvitation = async (inv: AdminInvitationRecord) => {
    if (!confirm(`Delete "${inv.displayCouple}" (/invite/${inv.slug})?`)) return;
    setBusyId(inv._id);
    try {
      const res = await fetch(`/api/admin/invitations/${inv._id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete invitation");
      toast.success("Invitation deleted");
      if (selectedInvId === inv._id) setSelectedInvId(null);
      await fetchOverview();
    } catch {
      toast.error("Could not delete invitation");
    } finally {
      setBusyId(null);
    }
  };

  const q = search.trim().toLowerCase();
  const filteredUsers = (data?.users || []).filter(
    (u) =>
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.invitations.some(
        (inv) =>
          inv.slug.toLowerCase().includes(q) ||
          inv.templateId.toLowerCase().includes(q) ||
          inv.displayCouple.toLowerCase().includes(q)
      )
  );

  const filteredInvitations = (data?.invitations || []).filter(
    (inv) =>
      !q ||
      inv.displayCouple.toLowerCase().includes(q) ||
      inv.slug.toLowerCase().includes(q) ||
      inv.templateId.toLowerCase().includes(q) ||
      inv.ownerName.toLowerCase().includes(q) ||
      inv.ownerEmail.toLowerCase().includes(q)
  );

  const selectedUser =
    filteredUsers.find((u) => u._id === selectedUserId) || filteredUsers[0] || null;
  const selectedInvitation =
    filteredInvitations.find((inv) => inv._id === selectedInvId) ||
    filteredInvitations[0] ||
    null;

  const navItems: {
    id: AdminSection;
    label: string;
    icon: typeof LayoutGrid;
    badge?: number;
  }[] = [
    { id: "overview", label: "Overview & Stats", icon: LayoutGrid },
    { id: "users", label: "Users & Templates", icon: Users, badge: data?.stats.totalUsers },
    {
      id: "invitations",
      label: "All Invitations",
      icon: FileText,
      badge: data?.stats.totalInvitations,
    },
    {
      id: "previews",
      label: "Template Previews",
      icon: ImageIcon,
      badge: TEMPLATE_REGISTRY.length,
    },
  ];

  const handleSaveTemplatePreview = async (
    templateId: string,
    previewImageUrl: string,
    previewPublicId?: string
  ) => {
    if (!previewImageUrl.trim()) {
      toast.error("Please upload an image or enter an image URL");
      return;
    }
    setSavingPreview(true);
    try {
      const res = await fetch("/api/admin/templates/previews", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId,
          previewImageUrl: previewImageUrl.trim(),
          previewPublicId,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to save preview");
      setTemplatePreviews((prev) => ({
        ...prev,
        [templateId]: {
          url: json.preview.url,
          publicId: json.preview.publicId,
        },
      }));
      setPreviewInputUrl("");
      toast.success("Template hero preview updated!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save preview");
    } finally {
      setSavingPreview(false);
    }
  };

  const handleResetTemplatePreview = async (templateId: string) => {
    setSavingPreview(true);
    try {
      const res = await fetch(
        `/api/admin/templates/previews?templateId=${encodeURIComponent(templateId)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Failed to reset preview");
      setTemplatePreviews((prev) => {
        const next = { ...prev };
        delete next[templateId];
        return next;
      });
      toast.success("Reset to default captured hero screenshot");
    } catch {
      toast.error("Could not reset template preview");
    } finally {
      setSavingPreview(false);
    }
  };

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#140B0F] p-5 text-[#F8EFE2]">
      <div>
        <div className="flex items-center gap-3 border-b border-white/10 pb-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B1E24] via-[#B83243] to-[#D4AF37] text-white shadow-lg">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="font-royal text-sm font-bold tracking-wider text-[#E5C178]">
              NIMANTRIKA
            </p>
            <p className="truncate text-[11px] text-white/60">Admin Studio</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#E5C178]">
            Signed In As
          </p>
          <p className="mt-0.5 truncate text-xs font-medium text-white/90">
            {adminEmail}
          </p>
        </div>

        <nav className="mt-6 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileNavOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  active
                    ? "bg-gradient-to-r from-[#8B1E24] to-[#B83243] text-white shadow-md"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-[#E5C178]" />
                  {item.label}
                </span>
                {typeof item.badge === "number" && (
                  <span className="rounded-full bg-black/30 px-2 py-0.5 text-[10px]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={fetchOverview}
          disabled={loading}
          className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-white/80 transition hover:bg-white/10"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh Data
        </button>
        <Link
          href="/"
          className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-white/80 transition hover:bg-white/10"
        >
          <Globe className="h-3.5 w-3.5 text-[#E5C178]" />
          View Public Site
        </Link>
        <button
          type="button"
          onClick={() => setSignOutOpen(true)}
          className="flex w-full items-center gap-2.5 rounded-xl bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-rose-200 transition hover:bg-[#8B1E24] hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-68 shrink-0 border-r border-[var(--border-subtle)] lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/70 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            className="h-full w-72"
            onClick={(e) => e.stopPropagation()}
          >
            {SidebarContent}
          </div>
        </div>
      )}

      {/* Right Main Workspace */}
      <main className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-4 py-3.5 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="rounded-lg border border-[var(--border-subtle)] p-2 lg:hidden"
              aria-label="Toggle admin menu"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <div>
              <h1 className="font-display text-2xl font-bold leading-none">
                {activeSection === "overview"
                  ? "Platform Overview"
                  : activeSection === "users"
                    ? "Users & Template Records"
                    : activeSection === "invitations"
                      ? "All Invitations"
                      : "Template Hero Preview Manager"}
              </h1>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Select any record on the left to inspect its full details on the right
              </p>
            </div>
          </div>

          {activeSection !== "overview" && (
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, slug..."
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2 pl-9 pr-4 text-xs"
              />
            </div>
          )}
        </header>

        <div className="flex-1 p-4 sm:p-6">
          {loading && !data ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-7 w-7 animate-spin text-[var(--accent-gold)]" />
            </div>
          ) : data ? (
            <>
              {/* OVERVIEW SECTION */}
              {activeSection === "overview" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
                      <p className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                        <Users className="h-3.5 w-3.5 text-[var(--accent-gold)]" /> Total Users
                      </p>
                      <p className="mt-1 font-display text-3xl font-bold">
                        {data.stats.totalUsers}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
                      <p className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                        <FileText className="h-3.5 w-3.5 text-[var(--accent-gold)]" /> Invitations
                      </p>
                      <p className="mt-1 font-display text-3xl font-bold">
                        {data.stats.totalInvitations}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {data.stats.publishedInvitations} published • {data.stats.draftInvitations} draft
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
                      <p className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                        <Eye className="h-3.5 w-3.5 text-sky-500" /> Total Views
                      </p>
                      <p className="mt-1 font-display text-3xl font-bold">
                        {data.stats.totalViews}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
                      <p className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                        <Heart className="h-3.5 w-3.5 text-rose-500" /> Total Likes
                      </p>
                      <p className="mt-1 font-display text-3xl font-bold">
                        {data.stats.totalLikes}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
                      <p className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                        <MessageSquareHeart className="h-3.5 w-3.5 text-emerald-500" /> RSVPs
                      </p>
                      <p className="mt-1 font-display text-3xl font-bold">
                        {data.stats.totalRsvps}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                    <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      <Sparkles className="h-4 w-4 text-[var(--accent-gold)]" />
                      Template Popularity
                    </h2>
                    <div className="mt-4 space-y-3">
                      {data.templateBreakdown.map((tb) => {
                        const pct = Math.max(
                          6,
                          Math.round(
                            (tb.count / Math.max(1, data.stats.totalInvitations)) * 100
                          )
                        );
                        return (
                          <div key={tb.templateId} className="space-y-1">
                            <div className="flex justify-between text-xs font-medium">
                              <span>{tb.templateId}</span>
                              <span>{tb.count}</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-secondary)]">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#8B1E24] to-[#D4AF37]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* USERS MASTER-DETAIL: LIST LEFT + DETAILS RIGHT */}
              {activeSection === "users" && (
                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Left List */}
                  <div className="space-y-2.5 lg:col-span-5">
                    {filteredUsers.map((u) => {
                      const isSelected = selectedUser?._id === u._id;
                      return (
                        <button
                          key={u._id}
                          type="button"
                          onClick={() => setSelectedUserId(u._id)}
                          className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                            isSelected
                              ? "border-[#8B1E24] bg-[#8B1E24]/8 shadow-md dark:border-[#E5C178] dark:bg-[#E5C178]/10"
                              : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-gold)]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--accent-gold)] bg-[var(--bg-secondary)]">
                              {u.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={u.image}
                                  alt={u.name}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <UserIcon className="h-4 w-4 text-[var(--text-muted)]" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-bold">{u.name}</p>
                              <p className="truncate text-xs text-[var(--text-muted)]">
                                {u.email}
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="rounded-full bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[11px] font-semibold">
                              {u.invitations.length}
                            </span>
                            <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Details */}
                  <div className="lg:col-span-7">
                    {selectedUser ? (
                      <div className="sticky top-24 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                          <div className="flex items-center gap-4">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--accent-gold)] bg-[var(--bg-secondary)]">
                              {selectedUser.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={selectedUser.image}
                                  alt={selectedUser.name}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <UserIcon className="h-7 w-7 text-[var(--text-muted)]" />
                              )}
                            </div>
                            <div>
                              <h2 className="font-display text-2xl font-bold">
                                {selectedUser.name}
                              </h2>
                              <p className="text-xs text-[var(--text-muted)]">
                                {selectedUser.email} •{" "}
                                <span className="uppercase">{selectedUser.provider}</span>
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-3 text-xs">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-secondary)] px-3 py-1.5 font-semibold">
                              <Eye className="h-3.5 w-3.5 text-sky-500" />
                              {selectedUser.totalViews} views
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-secondary)] px-3 py-1.5 font-semibold">
                              <Heart className="h-3.5 w-3.5 text-rose-500" />
                              {selectedUser.totalLikes} likes
                            </span>
                          </div>
                        </div>

                        <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          Created Templates ({selectedUser.invitations.length})
                        </h3>

                        {selectedUser.invitations.length > 0 ? (
                          <div className="mt-3 space-y-2.5">
                            {selectedUser.invitations.map((inv) => (
                              <div
                                key={inv._id}
                                className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4"
                              >
                                <div className="min-w-0 pr-3">
                                  <p className="truncate text-sm font-bold">
                                    {inv.displayCouple}
                                  </p>
                                  <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                                    {inv.templateId} • {inv.status} • /invite/{inv.slug}
                                  </p>
                                  <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                                    {inv.views} views • {inv.likesCount} likes
                                  </p>
                                </div>
                                <Link
                                  href={`/invite/${inv.slug}`}
                                  target="_blank"
                                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-gold)]"
                                >
                                  Open
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </Link>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-3 text-xs text-[var(--text-muted)]">
                            This user has not created any templates yet.
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="rounded-3xl border border-dashed border-[var(--border-subtle)] p-12 text-center text-xs text-[var(--text-muted)]">
                        No users match your search.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* INVITATIONS MASTER-DETAIL: LIST LEFT + DETAILS RIGHT */}
              {activeSection === "invitations" && (
                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Left List */}
                  <div className="space-y-2.5 lg:col-span-5">
                    {filteredInvitations.map((inv) => {
                      const isSelected = selectedInvitation?._id === inv._id;
                      return (
                        <button
                          key={inv._id}
                          type="button"
                          onClick={() => setSelectedInvId(inv._id)}
                          className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                            isSelected
                              ? "border-[#8B1E24] bg-[#8B1E24]/8 shadow-md dark:border-[#E5C178] dark:bg-[#E5C178]/10"
                              : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-gold)]"
                          }`}
                        >
                          <div className="min-w-0 pr-3">
                            <p className="truncate text-sm font-bold">
                              {inv.displayCouple}
                            </p>
                            <p className="truncate text-xs text-[var(--text-muted)]">
                              {inv.templateId} • {inv.ownerName}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                inv.status === "published"
                                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                  : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                              }`}
                            >
                              {inv.status}
                            </span>
                            <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Details */}
                  <div className="lg:col-span-7">
                    {selectedInvitation ? (
                      <div className="sticky top-24 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm">
                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--accent-gold)]">
                              {selectedInvitation.templateId} • {selectedInvitation.category}
                            </span>
                            <h2 className="mt-1 font-display text-3xl font-bold">
                              {selectedInvitation.displayCouple}
                            </h2>
                            <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                              /invite/{selectedInvitation.slug}
                            </p>
                          </div>

                          <button
                            type="button"
                            disabled={busyId === selectedInvitation._id}
                            onClick={() => handleToggleStatus(selectedInvitation)}
                            className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                              selectedInvitation.status === "published"
                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                            }`}
                          >
                            {selectedInvitation.status} (Click to Toggle)
                          </button>
                        </div>

                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
                            <p className="text-[11px] font-semibold uppercase text-[var(--text-muted)]">
                              Owner
                            </p>
                            <p className="mt-1 text-sm font-bold">
                              {selectedInvitation.ownerName}
                            </p>
                            <p className="text-xs text-[var(--text-muted)]">
                              {selectedInvitation.ownerEmail}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
                            <p className="flex items-center gap-1 text-[11px] font-semibold uppercase text-[var(--text-muted)]">
                              <Calendar className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                              Event Date
                            </p>
                            <p className="mt-1 text-sm font-bold">
                              {formatEventDate(selectedInvitation.mainEventDate)}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-semibold">
                            <Eye className="h-3.5 w-3.5 text-sky-500" />
                            {selectedInvitation.views} Views
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-semibold">
                            <Heart className="h-3.5 w-3.5 text-rose-500" />
                            {selectedInvitation.likesCount} Likes
                          </span>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
                          <Link
                            href={`/invite/${selectedInvitation.slug}`}
                            target="_blank"
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-5 py-2.5 text-xs font-semibold text-white shadow-md"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Open Live Invitation
                          </Link>
                          <button
                            type="button"
                            disabled={busyId === selectedInvitation._id}
                            onClick={() => handleDeleteInvitation(selectedInvitation)}
                            className="inline-flex items-center gap-2 rounded-full border border-red-500/30 px-5 py-2.5 text-xs font-semibold text-red-500 transition hover:bg-red-500/10"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete Invitation
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-3xl border border-dashed border-[var(--border-subtle)] p-12 text-center text-xs text-[var(--text-muted)]">
                        No invitations match your search.
                      </div>
                    )}
                  </div>
                </div>
              )}
              {/* TEMPLATE PREVIEWS MASTER-DETAIL */}
              {activeSection === "previews" && (
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="space-y-2.5 lg:col-span-5">
                    {TEMPLATE_REGISTRY.filter(
                      (t) =>
                        !q ||
                        t.name.toLowerCase().includes(q) ||
                        t.id.toLowerCase().includes(q)
                    ).map((t) => {
                      const isSelected = selectedTemplateId === t.id;
                      const hasOverride = Boolean(templatePreviews[t.id]);
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setSelectedTemplateId(t.id);
                            setPreviewInputUrl("");
                          }}
                          className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                            isSelected
                              ? "border-[#8B1E24] bg-[#8B1E24]/8 shadow-md dark:border-[#E5C178] dark:bg-[#E5C178]/10"
                              : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-gold)]"
                          }`}
                        >
                          <div className="min-w-0 pr-3">
                            <p className="truncate text-sm font-bold">{t.name}</p>
                            <p className="truncate text-xs text-[var(--text-muted)]">
                              {t.id}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            {hasOverride && (
                              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                                Custom
                              </span>
                            )}
                            <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-7">
                    {(() => {
                      const tpl =
                        TEMPLATE_REGISTRY.find((t) => t.id === selectedTemplateId) ||
                        TEMPLATE_REGISTRY[0];
                      const currentPreview =
                        templatePreviews[tpl.id]?.url ||
                        getDefaultTemplatePreviewSrc(tpl);
                      const hasOverride = Boolean(templatePreviews[tpl.id]);

                      return (
                        <div className="sticky top-24 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm">
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                            <div>
                              <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--accent-gold)]">
                                {tpl.id}
                              </span>
                              <h2 className="mt-1 font-display text-2xl font-bold">
                                {tpl.name} Hero Preview
                              </h2>
                            </div>
                            <Link
                              href={`/templates/${tpl.id}`}
                              target="_blank"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 text-xs font-semibold hover:border-[var(--accent-gold)]"
                            >
                              Open Live Template
                              <ExternalLink className="h-3.5 w-3.5" />
                            </Link>
                          </div>

                          <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={currentPreview}
                              alt={`${tpl.name} hero preview`}
                              className="h-64 w-full object-cover object-top"
                            />
                          </div>

                          <div className="mt-5 space-y-4">
                            <CloudinaryUploader
                              label="Upload New Hero Preview Image (Cloudinary)"
                              folder="nimantrika/template-previews"
                              onUploaded={(asset) =>
                                handleSaveTemplatePreview(
                                  tpl.id,
                                  asset.url,
                                  asset.publicId
                                )
                              }
                            />

                            <div className="flex flex-col gap-2 sm:flex-row">
                              <input
                                type="url"
                                value={previewInputUrl}
                                onChange={(e) => setPreviewInputUrl(e.target.value)}
                                placeholder="Or paste custom preview image URL..."
                                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs"
                              />
                              <button
                                type="button"
                                disabled={savingPreview || !previewInputUrl.trim()}
                                onClick={() =>
                                  handleSaveTemplatePreview(tpl.id, previewInputUrl)
                                }
                                className="rounded-xl bg-[#8B1E24] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
                              >
                                Save URL
                              </button>
                            </div>

                            {hasOverride && (
                              <button
                                type="button"
                                disabled={savingPreview}
                                onClick={() => handleResetTemplatePreview(tpl.id)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                                Reset to Default Hero Screenshot
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>
      </main>

      <SignOutConfirmModal
        open={signOutOpen}
        onCancel={() => setSignOutOpen(false)}
        onConfirm={handleLogout}
      />
    </div>
  );
}
