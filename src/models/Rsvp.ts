import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";

export interface IRsvp extends Document {
  invitationId: Types.ObjectId;
  guestName: string;
  phone?: string;
  attending: "yes" | "no" | "maybe";
  guestCount: number;
  message?: string;
  createdAt: Date;
  updatedAt: Date;
}

const RsvpSchema = new Schema<IRsvp>(
  {
    invitationId: {
      type: Schema.Types.ObjectId,
      ref: "Invitation",
      required: true,
      index: true,
    },
    guestName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    attending: {
      type: String,
      enum: ["yes", "no", "maybe"],
      required: true,
    },
    guestCount: {
      type: Number,
      default: 1,
      min: 1,
      max: 20,
    },
    message: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

export const Rsvp: Model<IRsvp> =
  mongoose.models.Rsvp || mongoose.model<IRsvp>("Rsvp", RsvpSchema);
