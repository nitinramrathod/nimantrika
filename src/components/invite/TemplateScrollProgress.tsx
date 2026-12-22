"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import type { InvitationData } from "@/types/invitation";

export function TemplateScrollProgress({
  barClass = "bg-gradient-to-r from-[#8B1E24] via-[#D4AF37] to-[#8B1E24]",
}: {
  barClass?: string;
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className={`no-print fixed left-0 right-0 top-0 z-40 h-1 origin-left ${barClass}`}
    />
  );
}

export function buildPortraitList(data: InvitationData) {
  const list: { url: string; caption: string }[] = [];
  if (data.heroImage?.url) {
    list.push({
      url: data.heroImage.url,
      caption:
        data.partnerOneName && data.partnerTwoName
          ? `${data.partnerOneName} & ${data.partnerTwoName}`
          : data.title,
    });
  }
  if (data.partnerOneImage?.url) {
    list.push({
      url: data.partnerOneImage.url,
      caption: data.partnerOneName || "Groom",
    });
  }
  if (data.partnerTwoImage?.url) {
    list.push({
      url: data.partnerTwoImage.url,
      caption: data.partnerTwoName || "Bride",
    });
  }
  return list;
}
