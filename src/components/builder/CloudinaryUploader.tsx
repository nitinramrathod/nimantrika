"use client";

import { useState } from "react";
import { Upload, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { MediaAsset } from "@/types/invitation";

interface CloudinaryUploaderProps {
  label: string;
  multiple?: boolean;
  folder?: string;
  onUploaded: (asset: MediaAsset) => void;
}

export function CloudinaryUploader({
  label,
  multiple = false,
  folder = "nimantrika/invitations",
  onUploaded,
}: CloudinaryUploaderProps) {
  const [uploading, setUploading] = useState(false);

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const signRes = await fetch("/api/upload/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder }),
      });
      const signData = await signRes.json();
      if (!signRes.ok) {
        throw new Error(signData.error || "Cloudinary signing failed");
      }

      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("api_key", signData.apiKey);
        formData.append("timestamp", String(signData.timestamp));
        formData.append("signature", signData.signature);
        formData.append("folder", signData.folder);

        const uploadRes = await fetch(
          `https://api.cloudinary.com/v1_1/${signData.cloudName}/image/upload`,
          { method: "POST", body: formData }
        );
        const uploaded = await uploadRes.json();
        if (!uploadRes.ok) {
          throw new Error(uploaded.error?.message || "Upload failed");
        }

        onUploaded({
          url: uploaded.secure_url,
          publicId: uploaded.public_id,
        });
      }
      toast.success("Image uploaded to Cloudinary!");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Upload failed — check Cloudinary env vars"
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--accent-gold)]/60 bg-[var(--bg-primary)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-secondary)]">
      {uploading ? (
        <Loader2 className="h-4 w-4 animate-spin text-[var(--accent-gold)]" />
      ) : (
        <Upload className="h-4 w-4 text-[var(--accent-gold)]" />
      )}
      <span>{uploading ? "Uploading..." : label}</span>
      <input
        type="file"
        accept="image/*"
        multiple={multiple}
        disabled={uploading}
        onChange={handleFiles}
        className="hidden"
      />
    </label>
  );
}

export function MediaThumbnail({
  asset,
  onRemove,
}: {
  asset: MediaAsset;
  onRemove: () => void;
}) {
  return (
    <div className="group relative aspect-square overflow-hidden rounded-xl border border-[var(--border-subtle)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset.url}
        alt="Uploaded media"
        className="h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove image"
        className="absolute right-1.5 top-1.5 rounded-full bg-black/70 p-1.5 text-white opacity-0 transition group-hover:opacity-100"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
