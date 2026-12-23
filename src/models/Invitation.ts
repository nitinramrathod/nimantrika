import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";
import type {
  ContactPerson,
  InvitationCategory,
  InvitationStatus,
  MediaAsset,
  SectionSettings,
  SubEventItem,
  TemplateId,
  ThemePreference,
  VenueInfo,
} from "@/types/invitation";

export interface IInvitation extends Document {
  userId: Types.ObjectId;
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
  mainEventDate: Date;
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
  audioEnabled: boolean;
  rsvpEnabled: boolean;
  sectionSettings?: SectionSettings;
  views: number;
  likesCount: number;
  likedBy: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const MediaAssetSchema = new Schema<MediaAsset>(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
  },
  { _id: false }
);

const SubEventSchema = new Schema<SubEventItem>(
  {
    title: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    dressCode: { type: String, trim: true },
    enabled: { type: Boolean, default: true },
  },
  { _id: false }
);

const ContactSchema = new Schema<ContactPerson>(
  {
    name: { type: String, required: true, trim: true },
    relation: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const VenueSchema = new Schema<VenueInfo>(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    mapUrl: { type: String, trim: true },
  },
  { _id: false }
);

const InvitationSchema = new Schema<IInvitation>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    templateId: {
      type: String,
      enum: [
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
      ],
      required: true,
    },
    category: {
      type: String,
      enum: [
        "wedding",
        "engagement",
        "reception",
        "haldi",
        "housewarming",
        "birthday",
        "anniversary",
        "other",
      ],
      required: true,
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    hostNames: { type: String, trim: true },
    partnerOneName: { type: String, trim: true },
    partnerTwoName: { type: String, trim: true },
    parentsInfo: { type: String, trim: true },
    welcomeMessage: { type: String, trim: true },
    mainEventDate: {
      type: Date,
      required: true,
    },
    events: {
      type: [SubEventSchema],
      default: [],
    },
    venue: {
      type: VenueSchema,
      required: true,
    },
    contacts: {
      type: [ContactSchema],
      default: [],
    },
    heroImage: {
      type: MediaAssetSchema,
      default: undefined,
    },
    partnerOneImage: {
      type: MediaAssetSchema,
      default: undefined,
    },
    partnerTwoImage: {
      type: MediaAssetSchema,
      default: undefined,
    },
    galleryImages: {
      type: [MediaAssetSchema],
      default: [],
    },
    themePreference: {
      type: String,
      enum: ["light", "dark", "auto"],
      default: "auto",
    },
    hashtag: { type: String, trim: true },
    dressCode: { type: String, trim: true },
    specialNote: { type: String, trim: true },
    audioEnabled: { type: Boolean, default: false },
    rsvpEnabled: { type: Boolean, default: true },
    sectionSettings: {
      type: {
        showCountdown: { type: Boolean, default: true },
        showCouple: { type: Boolean, default: true },
        showEvents: { type: Boolean, default: true },
        showVenue: { type: Boolean, default: true },
        showContacts: { type: Boolean, default: true },
        showGallery: { type: Boolean, default: true },
      },
      default: {
        showCountdown: true,
        showCouple: true,
        showEvents: true,
        showVenue: true,
        showContacts: true,
        showGallery: true,
      },
      _id: false,
    },
    views: { type: Number, default: 0 },
    likesCount: { type: Number, default: 0 },
    likedBy: {
      type: [Schema.Types.ObjectId],
      ref: "User",
      default: [],
    },
  },
  { timestamps: true }
);

export const Invitation: Model<IInvitation> =
  mongoose.models.Invitation ||
  mongoose.model<IInvitation>("Invitation", InvitationSchema);
