import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Invitation } from "@/models/Invitation";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    await connectDB();

    const invitation = await Invitation.findOne({
      slug: slug.toLowerCase(),
      status: "published",
    }).lean();

    if (!invitation) {
      return NextResponse.json(
        { error: "Invitation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ invitation });
  } catch (error) {
    console.error("GET /api/public/invite/[slug] error:", error);
    return NextResponse.json(
      { error: "Failed to load invitation" },
      { status: 500 }
    );
  }
}
