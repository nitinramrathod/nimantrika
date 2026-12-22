import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { Invitation } from "@/models/Invitation";

export async function POST(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const normalizedSlug = slug.toLowerCase();
    const cookieName = `vt_${normalizedSlug.replace(/[^a-z0-9_-]/g, "").slice(0, 48)}`;
    const cookieStore = await cookies();
    const alreadyCounted = cookieStore.get(cookieName)?.value;

    await connectDB();

    if (alreadyCounted) {
      const existing = await Invitation.findOne(
        { slug: normalizedSlug, status: "published" },
        { views: 1 }
      ).lean();
      return NextResponse.json({ views: existing?.views ?? 0, deduplicated: true });
    }

    const updated = await Invitation.findOneAndUpdate(
      { slug: normalizedSlug, status: "published" },
      { $inc: { views: 1 } },
      { new: true, projection: { views: 1 } }
    ).lean();

    if (!updated) {
      return NextResponse.json({ views: 0 });
    }

    const res = NextResponse.json({ views: updated.views ?? 0 });
    res.cookies.set(cookieName, "1", {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 5,
      path: "/",
    });
    return res;
  } catch (error) {
    console.error("POST /api/public/invite/[slug]/view error:", error);
    return NextResponse.json(
      { error: "Failed to record view" },
      { status: 500 }
    );
  }
}
