import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthSession } from "@/lib/auth";
import { User } from "@/models/User";
import { Invitation } from "@/models/Invitation";
import { Rsvp } from "@/models/Rsvp";

export async function GET() {
  try {
    const session = await getAuthSession();
    if (session?.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const adminEmail = session.user.email || "admin";

    await connectDB();

    const [users, invitations, totalRsvps] = await Promise.all([
      User.find({}, { name: 1, email: 1, image: 1, provider: 1, createdAt: 1 })
        .sort({ createdAt: -1 })
        .lean(),
      Invitation.find(
        {},
        {
          userId: 1,
          slug: 1,
          templateId: 1,
          category: 1,
          status: 1,
          title: 1,
          partnerOneName: 1,
          partnerTwoName: 1,
          hostNames: 1,
          mainEventDate: 1,
          views: 1,
          likesCount: 1,
          createdAt: 1,
        }
      )
        .sort({ createdAt: -1 })
        .lean(),
      Rsvp.countDocuments(),
    ]);

    const userMap = new Map(
      users.map((u) => [
        u._id.toString(),
        {
          _id: u._id.toString(),
          name: u.name,
          email: u.email,
          image: u.image || "",
          provider: u.provider,
          createdAt: u.createdAt?.toISOString() || "",
          totalViews: 0,
          totalLikes: 0,
          invitations: [] as {
            _id: string;
            slug: string;
            templateId: string;
            category: string;
            status: string;
            title: string;
            displayCouple: string;
            views: number;
            likesCount: number;
            createdAt: string;
          }[],
        },
      ])
    );

    const templateCounts = new Map<string, number>();
    let totalViews = 0;
    let totalLikes = 0;
    let publishedInvitations = 0;
    let draftInvitations = 0;

    const allInvitations = invitations.map((inv) => {
      const uid = inv.userId.toString();
      const views = inv.views ?? 0;
      const likesCount = inv.likesCount ?? 0;
      totalViews += views;
      totalLikes += likesCount;
      if (inv.status === "published") publishedInvitations += 1;
      else draftInvitations += 1;

      templateCounts.set(
        inv.templateId,
        (templateCounts.get(inv.templateId) ?? 0) + 1
      );

      const displayCouple =
        inv.partnerOneName && inv.partnerTwoName
          ? `${inv.partnerOneName} & ${inv.partnerTwoName}`
          : inv.hostNames || inv.title;

      const owner = userMap.get(uid);
      if (owner) {
        owner.totalViews += views;
        owner.totalLikes += likesCount;
        owner.invitations.push({
          _id: inv._id.toString(),
          slug: inv.slug,
          templateId: inv.templateId,
          category: inv.category,
          status: inv.status,
          title: inv.title,
          displayCouple,
          views,
          likesCount,
          createdAt: inv.createdAt?.toISOString() || "",
        });
      }

      return {
        _id: inv._id.toString(),
        slug: inv.slug,
        templateId: inv.templateId,
        category: inv.category,
        status: inv.status,
        title: inv.title,
        displayCouple,
        mainEventDate: inv.mainEventDate?.toISOString() || "",
        views,
        likesCount,
        createdAt: inv.createdAt?.toISOString() || "",
        ownerName: owner?.name || "Unknown User",
        ownerEmail: owner?.email || "",
      };
    });

    const templateBreakdown = Array.from(templateCounts.entries())
      .map(([templateId, count]) => ({ templateId, count }))
      .sort((a, b) => b.count - a.count);

    return NextResponse.json({
      adminEmail,
      stats: {
        totalUsers: users.length,
        totalInvitations: invitations.length,
        publishedInvitations,
        draftInvitations,
        totalViews,
        totalLikes,
        totalRsvps,
      },
      users: Array.from(userMap.values()),
      invitations: allInvitations,
      templateBreakdown,
    });
  } catch (error) {
    console.error("GET /api/admin/overview error:", error);
    return NextResponse.json(
      { error: "Failed to load admin overview" },
      { status: 500 }
    );
  }
}
