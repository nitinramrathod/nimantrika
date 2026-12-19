"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { InvitationData } from "@/types/invitation";
import { ChapterOverlays } from "./ui/ChapterOverlays";
import { FallbackInvitation } from "./ui/FallbackInvitation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MandapWorld = dynamic(
  () => import("./scene/MandapWorld").then((m) => m.MandapWorld),
  { ssr: false }
);

interface RoyalMandap3DProps {
  data: InvitationData;
  isPreview?: boolean;
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function RoyalMandap3D({ data, isPreview = false }: RoyalMandap3DProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [useFallback, setUseFallback] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !checkWebGLSupport()) {
      setUseFallback(true);
    }
  }, []);

  useGSAP(
    () => {
      if (useFallback || !scrollContainerRef.current) return;

      const trigger = ScrollTrigger.create({
        trigger: scrollContainerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          setProgress(self.progress);
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: scrollContainerRef, dependencies: [useFallback] }
  );

  const handleJumpToProgress = (target: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const maxScroll = container.scrollHeight - window.innerHeight;
    const top = container.offsetTop + maxScroll * target;
    window.scrollTo({ top, behavior: "smooth" });
  };

  if (useFallback) {
    return <FallbackInvitation data={data} isPreview={isPreview} />;
  }

  const isDark =
    data.themePreference === "dark" ||
    (data.themePreference === "auto" && resolvedTheme === "dark");

  return (
    <div ref={scrollContainerRef} className="relative h-[600vh] w-full">
      <MandapWorld
        progressRef={progressRef}
        isDark={isDark}
        heroImage={data.heroImage}
        partnerOneImage={data.partnerOneImage}
        partnerTwoImage={data.partnerTwoImage}
        galleryImages={data.galleryImages || []}
      />
      <ChapterOverlays
        data={data}
        progress={progress}
        onJumpToProgress={handleJumpToProgress}
        isPreview={isPreview}
      />
    </div>
  );
}
