import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { getAuthSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Invitation } from "@/models/Invitation";
import { Rsvp } from "@/models/Rsvp";
import { invitationSchema } from "@/lib/validations";
import { deleteCloudinaryAssets } from "@/lib/cloudinary";
import { slugify } from "@/lib/utils";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid invitation ID" }, { status: 400 });
    }

    await connectDB();
    const invitation = await Invitation.findById(id).lean();
    if (!invitation) {
      return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
    }

    if (invitation.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const rsvps = await Rsvp.find({ invitationId: id })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ invitation, rsvps });
  } catch (error) {
    console.error("GET /api/invitations/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to load invitation" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid invitation ID" }, { status: 400 });
    }

    await connectDB();
    const existing = await Invitation.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
    }

    if (existing.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const parsed = invitationSchema.safeParse({
      ...body,
      slug: slugify(body.slug || existing.slug),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid invitation data" },
        { status: 400 }
      );
    }

    if (parsed.data.slug !== existing.slug) {
      const slugTaken = await Invitation.findOne({
        slug: parsed.data.slug,
        _id: { $ne: id },
      }).lean();

      if (slugTaken) {
        return NextResponse.json(
          { error: "This custom URL slug is already in use" },
          { status: 409 }
        );
      }
    }

    existing.set({
      ...parsed.data,
      heroImage: parsed.data.heroImage ?? undefined,
      partnerOneImage: parsed.data.partnerOneImage ?? undefined,
      partnerTwoImage: parsed.data.partnerTwoImage ?? undefined,
      mainEventDate: new Date(parsed.data.mainEventDate),
    });
    await existing.save();

    return NextResponse.json({ invitation: existing });
  } catch (error) {
    console.error("PATCH /api/invitations/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update invitation" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid invitation ID" }, { status: 400 });
    }

    await connectDB();
    const invitation = await Invitation.findById(id);
    if (!invitation) {
      return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
    }

    if (invitation.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const publicIds: string[] = [];
    for (const singleImg of [
      invitation.heroImage,
      invitation.partnerOneImage,
      invitation.partnerTwoImage,
    ]) {
      if (singleImg?.publicId && !singleImg.publicId.startsWith("sample-")) {
        publicIds.push(singleImg.publicId);
      }
    }
    for (const img of invitation.galleryImages || []) {
      if (img.publicId && !img.publicId.startsWith("sample-")) {
        publicIds.push(img.publicId);
      }
    }

    await Promise.all([
      Invitation.deleteOne({ _id: id }),
      Rsvp.deleteMany({ invitationId: id }),
      deleteCloudinaryAssets(publicIds),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/invitations/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete invitation" },
      { status: 500 }
    );
  }
}
