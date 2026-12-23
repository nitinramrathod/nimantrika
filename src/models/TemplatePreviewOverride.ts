import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ITemplatePreviewOverride extends Document {
  templateId: string;
  previewImageUrl: string;
  previewPublicId?: string;
  updatedAt: Date;
}

const TemplatePreviewOverrideSchema = new Schema<ITemplatePreviewOverride>(
  {
    templateId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    previewImageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    previewPublicId: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

export const TemplatePreviewOverride: Model<ITemplatePreviewOverride> =
  mongoose.models.TemplatePreviewOverride ||
  mongoose.model<ITemplatePreviewOverride>(
    "TemplatePreviewOverride",
    TemplatePreviewOverrideSchema
  );
