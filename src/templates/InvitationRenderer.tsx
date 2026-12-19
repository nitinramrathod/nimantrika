"use client";

import type { InvitationData } from "@/types/invitation";
import { RoyalMandap3D } from "./royal-mandap-3d/RoyalMandap3D";
import { RoyalMarigoldTemplate } from "./RoyalMarigoldTemplate";
import { ModernVelvetTemplate } from "./ModernVelvetTemplate";
import { FloralPastelTemplate } from "./FloralPastelTemplate";
import { FestiveMinimalTemplate } from "./FestiveMinimalTemplate";

interface InvitationRendererProps {
  data: InvitationData;
  isPreview?: boolean;
}

export function InvitationRenderer({
  data,
  isPreview = false,
}: InvitationRendererProps) {
  const themeWrapper =
    data.themePreference === "dark"
      ? "dark"
      : data.themePreference === "light"
        ? "light"
        : "";

  const renderTemplate = () => {
    switch (data.templateId) {
      case "royal-mandap-3d":
        return <RoyalMandap3D data={data} isPreview={isPreview} />;
      case "royal-marigold":
        return <RoyalMarigoldTemplate data={data} isPreview={isPreview} />;
      case "modern-velvet":
        return <ModernVelvetTemplate data={data} isPreview={isPreview} />;
      case "floral-pastel":
        return <FloralPastelTemplate data={data} isPreview={isPreview} />;
      case "festive-minimal":
        return <FestiveMinimalTemplate data={data} isPreview={isPreview} />;
      default:
        return <RoyalMarigoldTemplate data={data} isPreview={isPreview} />;
    }
  };

  return <div className={themeWrapper}>{renderTemplate()}</div>;
}
