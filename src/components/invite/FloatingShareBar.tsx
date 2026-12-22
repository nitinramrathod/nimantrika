"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Check, QrCode, Share2, MessageCircle, Heart } from "lucide-react";
import { toast } from "sonner";
import { getInviteUrl } from "@/lib/utils";
import { QrModal } from "@/components/shared/QrModal";

interface FloatingShareBarProps {
  slug: string;
  title: string;
  eventDate?: string;
  occasionTitle?: string;
  isPreview?: boolean;
}

export function FloatingShareBar({
  slug,
  title,
  eventDate,
  occasionTitle,
  isPreview = false,
}: FloatingShareBarProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [likedByMe, setLikedByMe] = useState(false);
  const [liking, setLiking] = useState(false);

  useEffect(() => {
    if (isPreview || !slug) return;
    let active = true;
    fetch(`/api/public/invite/${encodeURIComponent(slug)}/like`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active || !json) return;
        setLikesCount(json.likesCount ?? 0);
        setLikedByMe(Boolean(json.likedByMe));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [slug, isPreview]);

  if (isPreview) return null;

  const inviteUrl = getInviteUrl(slug);

  const handleToggleLike = async () => {
    if (liking) return;
    setLiking(true);
    try {
      const res = await fetch(`/api/public/invite/${encodeURIComponent(slug)}/like`, {
        method: "POST",
      });
      const json = await res.json();
      if (res.status === 401) {
        toast.info("Please sign in to like this invitation");
        router.push(`/login?callbackUrl=${encodeURIComponent(`/invite/${slug}`)}`);
        return;
      }
      if (!res.ok) throw new Error(json.error || "Could not update like");
      setLikesCount(json.likesCount ?? 0);
      setLikedByMe(Boolean(json.likedByMe));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update like");
    } finally {
      setLiking(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    toast.success("Invitation link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `You are warmly invited to ${title}! Open our animated digital invitation here: ${inviteUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: `You are warmly invited to ${title}!`,
          url: inviteUrl,
        });
      } catch {
        // User cancelled
      }
    } else {
      handleCopy();
    }
  };

  return (
    <>
      <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-amber-300/30 bg-[#1B1014]/90 px-3 py-2 text-white shadow-2xl backdrop-blur-md">
        <button
          type="button"
          disabled={liking}
          onClick={handleToggleLike}
          aria-label={likedByMe ? "Unlike invitation" : "Like invitation"}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition hover:bg-white/10 ${
            likedByMe ? "text-rose-400" : "text-white"
          }`}
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              likedByMe ? "fill-rose-500 text-rose-500" : "text-rose-300"
            }`}
          />
          <span>{likesCount}</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition hover:bg-white/10"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-amber-300" />
          )}
          <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        </button>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1B6B52] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={handleNativeShare}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition hover:bg-white/10"
        >
          <Share2 className="h-3.5 w-3.5 text-amber-300" />
          <span className="hidden sm:inline">Share</span>
        </button>

        <button
          type="button"
          onClick={() => setQrOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition hover:bg-white/10"
        >
          <QrCode className="h-3.5 w-3.5 text-amber-300" />
          <span className="hidden sm:inline">QR</span>
        </button>
      </div>

      <QrModal
        slug={slug}
        title={title}
        eventDate={eventDate}
        occasionTitle={occasionTitle}
        open={qrOpen}
        onClose={() => setQrOpen(false)}
      />
    </>
  );
}
