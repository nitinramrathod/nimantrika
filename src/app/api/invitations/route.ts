import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Invitation } from "@/models/Invitation";
import { invitationSchema } from "@/lib/validations";
import { generateUniqueCode, slugify } from "@/lib/utils";

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const invitations = await Invitation.find(
      { userId: session.user.id },
      { likedBy: 0 }
    )
      .sort({ updatedAt: -1 })
      .lean();

    return NextResponse.json({ invitations });
  } catch (error) {
    console.error("GET /api/invitations error:", error);
    return NextResponse.json(
      { error: "Failed to fetch invitations" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = invitationSchema.safeParse({
      ...body,
      slug: slugify(body.slug || body.title || "invitation"),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid invitation data" },
        { status: 400 }
      );
    }

    await connectDB();

    let finalSlug = parsed.data.slug;
    const existing = await Invitation.findOne({ slug: finalSlug }).lean();
    if (existing) {
      finalSlug = `${finalSlug}-${generateUniqueCode(6)}`;
    }

    const created = await Invitation.create({
      ...parsed.data,
      heroImage: parsed.data.heroImage ?? undefined,
      partnerOneImage: parsed.data.partnerOneImage ?? undefined,
      partnerTwoImage: parsed.data.partnerTwoImage ?? undefined,
      slug: finalSlug,
      mainEventDate: new Date(parsed.data.mainEventDate),
      userId: session.user.id,
    });

    return NextResponse.json({ invitation: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/invitations error:", error);
    return NextResponse.json(
      { error: "Failed to create invitation" },
      { status: 500 }
    );
  }
}
