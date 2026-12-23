export type TemplateId =
  | "royal-mandap-3d"
  | "wedify-editorial"
  | "sage-polaroid"
  | "core-memories"
  | "celestial-noor"
  | "banarasi-crimson"
  | "udaipur-palace"
  | "forest-sangeet"
  | "royal-heritage"
  | "modern-minimal"
  | "modern-glass"
  | "botanical-elegance"
  | "bold-contemporary"
  | "royal-marigold"
  | "modern-velvet"
  | "floral-pastel"
  | "festive-minimal";

export type InvitationCategory =
  | "wedding"
  | "engagement"
  | "reception"
  | "haldi"
  | "housewarming"
  | "birthday"
  | "anniversary"
  | "other";

export type InvitationStatus = "draft" | "published";

export type ThemePreference = "light" | "dark" | "auto";

export interface SubEventItem {
  title: string;
  date: string;
  time: string;
  venue: string;
  dressCode?: string;
  enabled?: boolean;
}

export interface SectionSettings {
  showCountdown?: boolean;
  showCouple?: boolean;
  showEvents?: boolean;
  showVenue?: boolean;
  showContacts?: boolean;
  showGallery?: boolean;
}

export interface VenueInfo {
  name: string;
  address: string;
  city: string;
  mapUrl?: string;
}

export interface ContactPerson {
  name: string;
  relation: string;
  phone: string;
}

export interface MediaAsset {
  url: string;
  publicId: string;
}

export interface InvitationData {
  _id?: string;
  userId?: string;
  slug: string;
  templateId: TemplateId;
  category: InvitationCategory;
  status: InvitationStatus;
  title: string;
  hostNames?: string;
  partnerOneName?: string;
  partnerTwoName?: string;
  parentsInfo?: string;
  welcomeMessage?: string;
  mainEventDate: string;
  events: SubEventItem[];
  venue: VenueInfo;
  contacts: ContactPerson[];
  heroImage?: MediaAsset;
  partnerOneImage?: MediaAsset;
  partnerTwoImage?: MediaAsset;
  galleryImages: MediaAsset[];
  themePreference: ThemePreference;
  hashtag?: string;
  dressCode?: string;
  specialNote?: string;
  audioEnabled?: boolean;
  rsvpEnabled: boolean;
  sectionSettings?: SectionSettings;
  views?: number;
  likesCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface RsvpData {
  _id?: string;
  invitationId: string;
  guestName: string;
  phone?: string;
  attending: "yes" | "no" | "maybe";
  guestCount: number;
  message?: string;
  createdAt?: string;
}

export interface TemplateMetadata {
  id: TemplateId;
  name: string;
  tagline: string;
  description: string;
  categories: InvitationCategory[];
  badge: string;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    surfaceLight: string;
    surfaceDark: string;
  };
  sampleSlug: string;
  defaultData: Omit<InvitationData, "_id" | "userId" | "slug" | "status" | "views">;
}
