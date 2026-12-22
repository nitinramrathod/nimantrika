"use client";

import { useEffect } from "react";

export function InviteViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    if (!slug) return;
    const key = `nimantrika_vt_${slug}`;
    const now = Date.now();
    try {
      const last = Number(sessionStorage.getItem(key) || "0");
      if (now - last < 5000) return;
      sessionStorage.setItem(key, String(now));
    } catch {
      // Ignore storage errors in restricted contexts
    }

    fetch(`/api/public/invite/${encodeURIComponent(slug)}/view`, {
      method: "POST",
    }).catch(() => {});
  }, [slug]);

  return null;
}
