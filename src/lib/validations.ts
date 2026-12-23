import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Please enter a valid email address").toLowerCase(),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").toLowerCase(),
  password: z.string().min(1, "Password is required"),
});

export const mediaAssetSchema = z.object({
  url: z.string().url("Valid image URL is required"),
  publicId: z.string().min(1, "Public ID is required"),
});

export const subEventSchema = z.object({
  title: z.string().trim().min(1, "Event title is required").max(100),
  date: z.string().trim().min(1, "Event date is required"),
  time: z.string().trim().min(1, "Event time is required"),
  venue: z.string().trim().min(1, "Event venue is required").max(160),
  dressCode: z.string().trim().max(100).optional().default(""),
  enabled: z.boolean().optional().default(true),
});

export const sectionSettingsSchema = z.object({
  showCountdown: z.boolean().optional().default(true),
  showCouple: z.boolean().optional().default(true),
  showEvents: z.boolean().optional().default(true),
  showVenue: z.boolean().optional().default(true),
  showContacts: z.boolean().optional().default(true),
  showGallery: z.boolean().optional().default(true),
});

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Contact name is required").max(80),
  relation: z.string().trim().min(1, "Relation or role is required").max(60),
  phone: z.string().trim().min(7, "Valid phone number is required").max(20),
});

export const venueSchema = z.object({
  name: z.string().trim().min(1, "Venue name is required").max(120),
  address: z.string().trim().min(1, "Address is required").max(250),
  city: z.string().trim().min(1, "City is required").max(80),
  mapUrl: z
    .string()
    .trim()
    .url("Must be a valid URL")
    .optional()
    .or(z.literal("")),
});

export const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "Slug must be at least 3 characters")
  .max(70, "Slug must be under 70 characters")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug can only contain lowercase letters, numbers, and hyphens"
  );

export const invitationSchema = z.object({
  slug: slugSchema,
  templateId: z.enum([
    "royal-mandap-3d",
    "wedify-editorial",
    "sage-polaroid",
    "core-memories",
    "celestial-noor",
    "banarasi-crimson",
    "udaipur-palace",
    "forest-sangeet",
    "royal-heritage",
    "modern-minimal",
    "modern-glass",
    "botanical-elegance",
    "bold-contemporary",
    "royal-marigold",
    "modern-velvet",
    "floral-pastel",
    "festive-minimal",
  ]),
  category: z.enum([
    "wedding",
    "engagement",
    "reception",
    "haldi",
    "housewarming",
    "birthday",
    "anniversary",
    "other",
  ]),
  status: z.enum(["draft", "published"]).default("draft"),
  title: z.string().trim().min(2, "Invitation title is required").max(120),
  hostNames: z.string().trim().max(160).optional().default(""),
  partnerOneName: z.string().trim().max(80).optional().default(""),
  partnerTwoName: z.string().trim().max(80).optional().default(""),
  parentsInfo: z.string().trim().max(300).optional().default(""),
  welcomeMessage: z.string().trim().max(1000).optional().default(""),
  mainEventDate: z.string().min(1, "Main event date is required"),
  events: z.array(subEventSchema).max(12).default([]),
  venue: venueSchema,
  contacts: z.array(contactSchema).max(8).default([]),
  heroImage: mediaAssetSchema.optional().nullable(),
  partnerOneImage: mediaAssetSchema.optional().nullable(),
  partnerTwoImage: mediaAssetSchema.optional().nullable(),
  galleryImages: z.array(mediaAssetSchema).max(6, "Maximum 6 gallery photos allowed").default([]),
  themePreference: z.enum(["light", "dark", "auto"]).default("auto"),
  hashtag: z.string().trim().max(60).optional().default(""),
  dressCode: z.string().trim().max(120).optional().default(""),
  specialNote: z.string().trim().max(500).optional().default(""),
  audioEnabled: z.boolean().optional().default(false),
  rsvpEnabled: z.boolean().default(true),
  sectionSettings: sectionSettingsSchema.optional(),
});

export const rsvpSchema = z.object({
  guestName: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().max(20).optional().default(""),
  attending: z.enum(["yes", "no", "maybe"]),
  guestCount: z.coerce.number().int().min(1).max(20).default(1),
  message: z.string().trim().max(400).optional().default(""),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type InvitationInput = z.infer<typeof invitationSchema>;
export type RsvpInput = z.infer<typeof rsvpSchema>;
