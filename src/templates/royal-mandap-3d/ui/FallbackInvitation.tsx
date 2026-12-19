"use client";

import type { InvitationData } from "@/types/invitation";
import { RoyalMarigoldTemplate } from "@/templates/RoyalMarigoldTemplate";

/**
 * Graceful fallback when WebGL is unavailable or prefers-reduced-motion is enabled.
 */
export function FallbackInvitation({
  data,
  isPreview = false,
}: {
  data: InvitationData;
  isPreview?: boolean;
}) {
  return <RoyalMarigoldTemplate data={data} isPreview={isPreview} />;
}
