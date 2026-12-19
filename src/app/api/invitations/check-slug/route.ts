import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Invitation } from "@/models/Invitation";
import { slugSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const rawSlug = searchParams.get("slug") || "";
  const excludeId = searchParams.get("excludeId");

  try {

    const cleanSlug = slugify(rawSlug);
    const parsed = slugSchema.safeParse(cleanSlug);
    if (!parsed.success) {
      return NextResponse.json({
        available: false,
        slug: cleanSlug,
        reason: parsed.error.issues[0]?.message || "Invalid slug format",
      });
    }

    await connectDB();
    const query: Record<string, unknown> = { slug: parsed.data };
    if (excludeId && mongoose.Types.ObjectId.isValid(excludeId)) {
      query._id = { $ne: excludeId };
    }

    const existing = await Invitation.findOne(query).select("_id").lean();

    return NextResponse.json({
      available: !existing,
      slug: parsed.data,
      reason: existing ? "This URL slug is already taken" : undefined,
    });
  } catch (error) {
    console.error("GET /api/invitations/check-slug error:", error);
    return NextResponse.json(
      { available: false, reason: "Unable to check slug availability" },
      { status: 500 }
    );
  }
}
