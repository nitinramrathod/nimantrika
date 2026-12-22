import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthSession } from "@/lib/auth";
import { Invitation } from "@/models/Invitation";
import { Rsvp } from "@/models/Rsvp";
import { deleteCloudinaryAssets } from "@/lib/cloudinary";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAuthSession();
    if (session?.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const body = await req.json();
    const status = body?.status === "published" ? "published" : "draft";

    await connectDB();
    const updated = await Invitation.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
    }

    return NextResponse.json({ status: updated.status });
  } catch (error) {
    console.error("PATCH /api/admin/invitations/[id] error:", error);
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
    if (session?.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    await connectDB();

    const inv = await Invitation.findById(id);
    if (!inv) {
      return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
    }

    const publicIds: string[] = [];
    if (inv.heroImage?.publicId) publicIds.push(inv.heroImage.publicId);
    if (inv.partnerOneImage?.publicId) publicIds.push(inv.partnerOneImage.publicId);
    if (inv.partnerTwoImage?.publicId) publicIds.push(inv.partnerTwoImage.publicId);
    for (const img of inv.galleryImages || []) {
      if (img.publicId) publicIds.push(img.publicId);
    }

    if (publicIds.length > 0) {
      await deleteCloudinaryAssets(publicIds).catch(() => {});
    }

    await Rsvp.deleteMany({ invitationId: inv._id });
    await inv.deleteOne();

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/invitations/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete invitation" },
      { status: 500 }
    );
  }
}
