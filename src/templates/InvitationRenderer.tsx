"use client";

import type { InvitationData } from "@/types/invitation";
import { RoyalMandap3D } from "./royal-mandap-3d/RoyalMandap3D";
import { WedifyEditorialTemplate } from "./WedifyEditorialTemplate";
import { SagePolaroidTemplate } from "./SagePolaroidTemplate";
import { CoreMemoriesTemplate } from "./CoreMemoriesTemplate";
import { CelestialNoorTemplate } from "./CelestialNoorTemplate";
import { BanarasiCrimsonTemplate } from "./BanarasiCrimsonTemplate";
import { UdaipurPalaceTemplate } from "./UdaipurPalaceTemplate";
import { ForestSangeetTemplate } from "./ForestSangeetTemplate";
import { RoyalHeritageTemplate } from "./biodata/RoyalHeritageTemplate";
import { ModernMinimalTemplate } from "./biodata/ModernMinimalTemplate";
import { ModernGlassTemplate } from "./biodata/ModernGlassTemplate";
import { BotanicalEleganceTemplate } from "./biodata/BotanicalEleganceTemplate";
import { BoldContemporaryTemplate } from "./biodata/BoldContemporaryTemplate";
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

  const settings = data.sectionSettings;
  const filteredData: InvitationData = {
    ...data,
    events:
      settings?.showEvents === false
        ? []
        : (data.events || []).filter((ev) => ev.enabled !== false),
    galleryImages:
      settings?.showGallery === false ? [] : data.galleryImages || [],
    contacts: settings?.showContacts === false ? [] : data.contacts || [],
    ...(settings?.showCouple === false
      ? {
          partnerOneImage: undefined,
          partnerTwoImage: undefined,
          parentsInfo: "",
          welcomeMessage: "",
        }
      : {}),
  };

  const renderTemplate = () => {
    switch (filteredData.templateId) {
      case "royal-mandap-3d":
        return <RoyalMandap3D data={filteredData} isPreview={isPreview} />;
      case "wedify-editorial":
        return <WedifyEditorialTemplate data={filteredData} isPreview={isPreview} />;
      case "sage-polaroid":
        return <SagePolaroidTemplate data={filteredData} isPreview={isPreview} />;
      case "core-memories":
        return <CoreMemoriesTemplate data={filteredData} isPreview={isPreview} />;
      case "celestial-noor":
        return <CelestialNoorTemplate data={filteredData} isPreview={isPreview} />;
      case "banarasi-crimson":
        return <BanarasiCrimsonTemplate data={filteredData} isPreview={isPreview} />;
      case "udaipur-palace":
        return <UdaipurPalaceTemplate data={filteredData} isPreview={isPreview} />;
      case "forest-sangeet":
        return <ForestSangeetTemplate data={filteredData} isPreview={isPreview} />;
      case "royal-heritage":
        return <RoyalHeritageTemplate data={filteredData} isPreview={isPreview} />;
      case "modern-minimal":
        return <ModernMinimalTemplate data={filteredData} isPreview={isPreview} />;
      case "modern-glass":
        return <ModernGlassTemplate data={filteredData} isPreview={isPreview} />;
      case "botanical-elegance":
        return <BotanicalEleganceTemplate data={filteredData} isPreview={isPreview} />;
      case "bold-contemporary":
        return <BoldContemporaryTemplate data={filteredData} isPreview={isPreview} />;
      case "royal-marigold":
        return <RoyalMarigoldTemplate data={filteredData} isPreview={isPreview} />;
      case "modern-velvet":
        return <ModernVelvetTemplate data={filteredData} isPreview={isPreview} />;
      case "floral-pastel":
        return <FloralPastelTemplate data={filteredData} isPreview={isPreview} />;
      case "festive-minimal":
        return <FestiveMinimalTemplate data={filteredData} isPreview={isPreview} />;
      default:
        return <RoyalMarigoldTemplate data={filteredData} isPreview={isPreview} />;
    }
  };

  return <div className={themeWrapper}>{renderTemplate()}</div>;
}
