"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { X, Loader2, Lock, User as UserIcon, Eye, EyeOff, Trash2 } from "lucide-react";
import { CloudinaryUploader } from "@/components/builder/CloudinaryUploader";

interface ProfileSettingsModalProps {
  open: boolean;
  onClose: () => void;
  onProfileUpdated?: (profile: { name: string; image: string }) => void;
}

export function ProfileSettingsModal({
  open,
  onClose,
  onProfileUpdated,
}: ProfileSettingsModalProps) {
  const { update } = useSession();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [hasPassword, setHasPassword] = useState(true);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    fetch("/api/user/profile")
      .then((res) => res.json())
      .then((json) => {
        if (json.profile) {
          setName(json.profile.name || "");
          setEmail(json.profile.email || "");
          setImage(json.profile.image || "");
          setHasPassword(Boolean(json.profile.hasPassword));
        }
      })
      .catch(() => toast.error("Failed to load profile"))
      .finally(() => setLoading(false));
  }, [open]);

  if (!open) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword && newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    setSaving(true);
    try {
      const payload: Record<string, string> = {
        name: name.trim(),
        image: image.trim(),
      };
      if (newPassword) {
        payload.newPassword = newPassword;
        if (hasPassword) payload.currentPassword = currentPassword;
      }

      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Update failed");

      await update({
        name: json.profile.name,
        image: json.profile.image,
      });

      onProfileUpdated?.({
        name: json.profile.name,
        image: json.profile.image,
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Profile updated successfully!");
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              Account &amp; Profile
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Update your avatar, display name, and password
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[var(--text-muted)] transition hover:bg-[var(--bg-secondary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-[var(--accent-gold)]" />
          </div>
        ) : (
          <form onSubmit={handleSave} className="mt-5 space-y-5">
            {/* Avatar Section */}
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 p-4 sm:flex-row">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[var(--accent-gold)] bg-[var(--bg-secondary)] flex items-center justify-center">
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={image}
                    alt={name || "Avatar"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserIcon className="h-8 w-8 text-[var(--text-muted)]" />
                )}
              </div>
              <div className="flex-1 space-y-2 w-full">
                <CloudinaryUploader
                  label={image ? "Change Avatar Photo" : "Upload Avatar Photo"}
                  folder="nimantrika/avatars"
                  onUploaded={(asset) => setImage(asset.url)}
                />
                {image && (
                  <button
                    type="button"
                    onClick={() => setImage("")}
                    className="inline-flex items-center gap-1 text-xs font-medium text-red-500 hover:underline"
                  >
                    <Trash2 className="h-3 w-3" /> Remove Avatar
                  </button>
                )}
              </div>
            </div>

            {/* Name & Email */}
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Email Address
                </label>
                <input
                  type="email"
                  disabled
                  value={email}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 px-4 py-2.5 text-sm text-[var(--text-muted)]"
                />
              </div>
            </div>

            {/* Change Password */}
            <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <Lock className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                  {hasPassword ? "Change Password" : "Set Account Password"}
                </span>
                <button
                  type="button"
                  onClick={() => setShowPasswords((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {showPasswords ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> Hide
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Show
                    </>
                  )}
                </button>
              </div>

              {hasPassword && (
                <input
                  type={showPasswords ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Current Password"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm"
                />
              )}

              <div className="grid gap-2.5 sm:grid-cols-2">
                <input
                  type={showPasswords ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New Password (min 6 chars)"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm"
                />
                <input
                  type={showPasswords ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm New Password"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[var(--border-subtle)] px-5 py-2 text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-6 py-2 text-sm font-semibold text-white shadow-md disabled:opacity-50"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
