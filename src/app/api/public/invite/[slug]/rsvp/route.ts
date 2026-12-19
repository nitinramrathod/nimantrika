import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Invitation } from "@/models/Invitation";
import { Rsvp } from "@/models/Rsvp";
import { rsvpSchema } from "@/lib/validations";

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const body = await req.json();
    const parsed = rsvpSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid RSVP details" },
        { status: 400 }
      );
    }

    await connectDB();
    const invitation = await Invitation.findOne({
      slug: slug.toLowerCase(),
      status: "published",
    })
      .select("_id rsvpEnabled")
      .lean();

    if (!invitation) {
      return NextResponse.json(
        { error: "Invitation not found" },
        { status: 404 }
      );
    }

    if (!invitation.rsvpEnabled) {
      return NextResponse.json(
        { error: "RSVP is closed for this invitation" },
        { status: 403 }
      );
    }

    const rsvp = await Rsvp.create({
      invitationId: invitation._id,
      ...parsed.data,
    });

    return NextResponse.json({ rsvp }, { status: 201 });
  } catch (error) {
    console.error("POST /api/public/invite/[slug]/rsvp error:", error);
    return NextResponse.json(
      { error: "Failed to submit RSVP" },
      { status: 500 }
    );
  }
}
