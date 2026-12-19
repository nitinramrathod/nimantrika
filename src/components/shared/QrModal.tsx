"use client";

import { useState } from "react";
import { X, Download, Copy, Check, QrCode, Share2 } from "lucide-react";
import { toast } from "sonner";
import { getInviteUrl } from "@/lib/utils";

interface QrModalProps {
  slug: string;
  title: string;
  open: boolean;
  onClose: () => void;
}

export function QrModal({ slug, title, open, onClose }: QrModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const inviteUrl = getInviteUrl(slug);
  const qrPngUrl = `/api/qr/${slug}?format=png`;
  const qrDownloadPng = `/api/qr/${slug}?format=png&download=1`;
  const qrDownloadSvg = `/api/qr/${slug}?format=svg&download=1`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    toast.success("Invitation link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `You are warmly invited to ${title}! View our digital invitation here: ${inviteUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-[var(--text-muted)] transition hover:bg-[var(--bg-secondary)]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8B1E24]/10 text-[#8B1E24] dark:text-[#E5C178]">
            <QrCode className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-royal text-lg font-bold text-[var(--text-primary)]">
              Share &amp; QR Code
            </h3>
            <p className="text-xs text-[var(--text-muted)]">{title}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center rounded-2xl border border-[var(--border-subtle)] bg-[#FFFBF2] p-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={qrPngUrl}
            alt={`QR code for ${title}`}
            className="h-52 w-52 rounded-xl object-contain"
          />
          <p className="mt-3 text-center text-xs font-medium text-[#6E5549]">
            Scan with any phone camera to open the invitation
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2">
          <span className="flex-1 truncate text-xs text-[var(--text-primary)]">
            {inviteUrl}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-lg bg-[#8B1E24] px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <a
            href={qrDownloadPng}
            download={`nimantrika-${slug}.png`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
          >
            <Download className="h-3.5 w-3.5" />
            PNG
          </a>
          <a
            href={qrDownloadSvg}
            download={`nimantrika-${slug}.svg`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
          >
            <Download className="h-3.5 w-3.5" />
            SVG
          </a>
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#145A46] py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
          >
            <Share2 className="h-3.5 w-3.5" />
            WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
