import { NextResponse } from "next/server";
import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { getAuthSession } from "@/lib/auth";
import { Invitation } from "@/models/Invitation";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const normalizedSlug = slug.toLowerCase();
    const session = await getAuthSession();

    await connectDB();
    const inv = await Invitation.findOne(
      { slug: normalizedSlug, status: "published" },
      { likesCount: 1, likedBy: 1 }
    ).lean();

    if (!inv) {
      return NextResponse.json({ likesCount: 0, likedByMe: false });
    }

    const userId = session?.user?.id;
    const likedByMe = userId
      ? (inv.likedBy || []).some((id) => id.toString() === userId)
      : false;

    return NextResponse.json({
      likesCount: inv.likesCount ?? (inv.likedBy ? inv.likedBy.length : 0),
      likedByMe,
    });
  } catch (error) {
    console.error("GET /api/public/invite/[slug]/like error:", error);
    return NextResponse.json(
      { error: "Failed to fetch likes" },
      { status: 500 }
    );
  }
}

export async function POST(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Please sign in to like this invitation", requiresAuth: true },
        { status: 401 }
      );
    }

    const { slug } = await context.params;
    const normalizedSlug = slug.toLowerCase();

    await connectDB();
    const inv = await Invitation.findOne({
      slug: normalizedSlug,
      status: "published",
    });

    if (!inv) {
      return NextResponse.json(
        { error: "Invitation not found" },
        { status: 404 }
      );
    }

    const userObjectId = new Types.ObjectId(session.user.id);
    const alreadyLiked = (inv.likedBy || []).some(
      (id) => id.toString() === session.user.id
    );

    if (alreadyLiked) {
      inv.likedBy = inv.likedBy.filter(
        (id) => id.toString() !== session.user.id
      );
    } else {
      inv.likedBy.push(userObjectId);
    }

    inv.likesCount = inv.likedBy.length;
    await inv.save();

    return NextResponse.json({
      likesCount: inv.likesCount,
      likedByMe: !alreadyLiked,
    });
  } catch (error) {
    console.error("POST /api/public/invite/[slug]/like error:", error);
    return NextResponse.json(
      { error: "Failed to update like" },
      { status: 500 }
    );
  }
}
