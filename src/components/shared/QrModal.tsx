"use client";

import { useState } from "react";
import { X, Download, Copy, Check, QrCode, Share2, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { getInviteUrl } from "@/lib/utils";

interface QrModalProps {
  slug: string;
  title: string;
  eventDate?: string;
  occasionTitle?: string;
  open: boolean;
  onClose: () => void;
}

function wrapCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, currentY);
}

export function QrModal({
  slug,
  title,
  eventDate = "Date TBA",
  occasionTitle = "Shubh Vivah",
  open,
  onClose,
}: QrModalProps) {
  const [copied, setCopied] = useState(false);
  const [downloadingCard, setDownloadingCard] = useState(false);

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

  const loadImage = (src: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });

  const handleDownloadDesignerCard = async () => {
    setDownloadingCard(true);
    try {
      const [bgImg, qrImg] = await Promise.all([
        loadImage("/images/card/QR-background.webp"),
        loadImage(qrPngUrl),
      ]);

      const canvas = document.createElement("canvas");
      const W = 1080;
      const H = 1920;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unsupported");

      // Draw Indian embossed floral card background
      ctx.drawImage(bgImg, 0, 0, W, H);

      ctx.textAlign = "center";

      // Auspicious Header
      ctx.fillStyle = "#8B1E24";
      ctx.font = "600 28px Georgia, serif";
      ctx.fillText("॥ शुभ निमंत्रण ॥", W / 2, 520);

      // Occasion Title
      ctx.fillStyle = "#A4741B";
      ctx.font = "700 26px Georgia, serif";
      ctx.fillText(occasionTitle.toUpperCase(), W / 2, 572);

      // Decorative Gold Divider
      ctx.strokeStyle = "#C69214";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 140, 602);
      ctx.lineTo(W / 2 + 140, 602);
      ctx.stroke();

      // Bride & Groom Names
      ctx.fillStyle = "#6B1117";
      ctx.font = "italic bold 72px Georgia, serif";
      wrapCenteredText(ctx, title, W / 2, 690, 560, 78);

      // Date of Function
      ctx.fillStyle = "#4A2C1D";
      ctx.font = "600 30px Georgia, serif";
      ctx.fillText(eventDate, W / 2, 815);

      // Ornate Gold QR Frame Box
      const qrSize = 370;
      const qrX = (W - qrSize) / 2;
      const qrY = 875;

      ctx.fillStyle = "#FFFDF8";
      ctx.fillRect(qrX - 24, qrY - 24, qrSize + 48, qrSize + 48);
      ctx.strokeStyle = "#C69214";
      ctx.lineWidth = 5;
      ctx.strokeRect(qrX - 24, qrY - 24, qrSize + 48, qrSize + 48);
      ctx.strokeStyle = "#8B1E24";
      ctx.lineWidth = 2;
      ctx.strokeRect(qrX - 14, qrY - 14, qrSize + 28, qrSize + 28);

      ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

      // Scan Instruction
      ctx.fillStyle = "#6E5549";
      ctx.font = "600 22px sans-serif";
      ctx.fillText("SCAN TO OPEN DIGITAL INVITATION", W / 2, qrY + qrSize + 68);

      // URL Badge
      ctx.fillStyle = "#8B1E24";
      ctx.font = "600 23px monospace";
      wrapCenteredText(ctx, inviteUrl, W / 2, qrY + qrSize + 115, 580, 30);

      const dataUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `nimantrika-card-${slug}.png`;
      a.click();
      toast.success("Designer QR Invitation Card downloaded!");
    } catch {
      toast.error("Could not generate designer card PNG");
    } finally {
      setDownloadingCard(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-md rounded-3xl border border-[#C69214]/40 bg-[var(--bg-card)] p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 rounded-full p-2 text-[var(--text-muted)] transition hover:bg-[var(--bg-secondary)]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8B1E24]/10 text-[#8B1E24] dark:text-[#E5C178]">
            <QrCode className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-royal text-base font-bold text-[var(--text-primary)]">
              Royal QR Invitation Card
            </h3>
            <p className="text-xs text-[var(--text-muted)]">{title}</p>
          </div>
        </div>

        {/* DESIGNER INDIAN QR CARD PREVIEW WITH /images/card/QR-background.webp */}
        <div
          className="relative mx-auto mt-4 flex aspect-[9/16] max-h-[430px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#C69214]/50 bg-cover bg-center px-8 py-10 text-center shadow-xl"
          style={{
            backgroundImage: "url('/images/card/QR-background.webp')",
          }}
        >
          <div className="relative z-10 flex w-full max-w-[235px] flex-col items-center">
            <span className="text-[9px] font-bold tracking-[0.25em] text-[#8B1E24] uppercase">
              ॥ शुभ निमंत्रण ॥
            </span>
            <span className="mt-0.5 font-royal text-[10px] font-bold tracking-[0.18em] text-[#9A6F18] uppercase">
              {occasionTitle}
            </span>

            <h4 className="mt-1.5 font-display text-2xl font-bold leading-tight text-[#6B1117]">
              {title}
            </h4>
            <p className="mt-0.5 text-[10px] font-semibold text-[#5C4033]">
              {eventDate}
            </p>

            <div className="mt-2.5 rounded-xl border-2 border-[#C69214] bg-[#FFFDF8] p-2 shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrPngUrl}
                alt={`QR code for ${title}`}
                className="h-28 w-28 object-contain"
              />
            </div>

            <p className="mt-2 text-[8px] font-bold tracking-[0.18em] text-[#6E5549] uppercase">
              Scan For Invitation
            </p>
            <p className="mt-1 w-full truncate rounded-full bg-[#8B1E24]/10 px-2.5 py-0.5 font-mono text-[8px] font-semibold text-[#8B1E24]">
              {inviteUrl}
            </p>
          </div>
        </div>

        {/* PRIMARY DOWNLOAD DESIGNER CARD BUTTON */}
        <button
          type="button"
          disabled={downloadingCard}
          onClick={handleDownloadDesignerCard}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B1E24] via-[#A62630] to-[#C69214] py-3 text-xs font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
        >
          {downloadingCard ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          {downloadingCard
            ? "Rendering High-Res Card..."
            : "Download Designer QR Card (PNG)"}
        </button>

        {/* URL COPY BAR */}
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2">
          <span className="flex-1 truncate text-xs text-[var(--text-primary)]">
            {inviteUrl}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-lg bg-[#8B1E24] px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <a
            href={qrDownloadPng}
            download={`nimantrika-qr-${slug}.png`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
          >
            <Download className="h-3.5 w-3.5" />
            QR PNG
          </a>
          <a
            href={qrDownloadSvg}
            download={`nimantrika-qr-${slug}.svg`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
          >
            <Download className="h-3.5 w-3.5" />
            QR SVG
          </a>
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#145A46] py-2 text-xs font-semibold text-white transition hover:brightness-110"
          >
            <Share2 className="h-3.5 w-3.5" />
            WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
