import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connectDB } from "@/lib/db";
import { Invitation } from "@/models/Invitation";
import { getAuthSession } from "@/lib/auth";
import { formatEventDate, getInviteUrl } from "@/lib/utils";
import { InvitationRenderer } from "@/templates/InvitationRenderer";
import { InviteViewTracker } from "@/components/invite/InviteViewTracker";
import { InvitationLoader } from "@/components/shared/InvitationLoader";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { TEMPLATE_REGISTRY } from "@/templates/registry";
import type { InvitationData } from "@/types/invitation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase();

  try {
    await connectDB();
    const inv = await Invitation.findOne({ slug: normalizedSlug }).lean();
    if (inv) {
      const couple =
        inv.partnerOneName && inv.partnerTwoName
          ? `${inv.partnerOneName} & ${inv.partnerTwoName}`
          : inv.hostNames || inv.title;

      const title = `${couple} — ${inv.title}`;
      const description = `You are warmly invited on ${formatEventDate(
        inv.mainEventDate
      )} at ${inv.venue.name}, ${inv.venue.city}.`;

      return {
        title,
        description,
        openGraph: {
          title,
          description,
          url: getInviteUrl(inv.slug),
          type: "website",
          images: inv.heroImage?.url
            ? [{ url: inv.heroImage.url, width: 1200, height: 630, alt: title }]
            : [],
        },
        twitter: {
          card: "summary_large_image",
          title,
          description,
          images: inv.heroImage?.url ? [inv.heroImage.url] : [],
        },
      };
    }
  } catch {
    // Fall through to sample template metadata if DB is unavailable
  }

  const sampleTemplate = TEMPLATE_REGISTRY.find(
    (t) => t.sampleSlug === normalizedSlug
  );
  if (sampleTemplate) {
    const d = sampleTemplate.defaultData;
    const couple =
      d.partnerOneName && d.partnerTwoName
        ? `${d.partnerOneName} & ${d.partnerTwoName}`
        : d.hostNames || d.title;
    const title = `${couple} — ${d.title}`;
    const description = `You are warmly invited on ${formatEventDate(
      d.mainEventDate
    )} at ${d.venue.name}, ${d.venue.city}.`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        url: getInviteUrl(sampleTemplate.sampleSlug),
        type: "website",
        images: d.heroImage?.url
          ? [{ url: d.heroImage.url, width: 1200, height: 630, alt: title }]
          : [],
      },
    };
  }

  return {
    title: "Invitation Not Found | Nimantrika",
  };
}

async function PublicInviteContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase();

  const inv = await (async () => {
    try {
      await connectDB();
      return await Invitation.findOne({ slug: normalizedSlug }).lean();
    } catch {
      return null;
    }
  })();

  if (!inv) {
    const sampleTemplate = TEMPLATE_REGISTRY.find(
      (t) => t.sampleSlug === normalizedSlug
    );
    if (sampleTemplate) {
      const sampleData: InvitationData = {
        ...sampleTemplate.defaultData,
        slug: sampleTemplate.sampleSlug,
        status: "published",
      };
      return (
        <>
          <SmoothScroll />
          <InvitationRenderer data={sampleData} />
        </>
      );
    }

    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <h1 className="font-display text-4xl font-bold">Invitation Not Found</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          This invitation link may have expired or been removed.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-full bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-white"
        >
          Back to Nimantrika
        </Link>
      </div>
    );
  }

  if (inv.status !== "published") {
    const session = await getAuthSession();
    const isOwner = session?.user?.id === inv.userId.toString();
    if (!isOwner) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
          <h1 className="font-display text-4xl font-bold">
            Invitation Coming Soon
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            The hosts are still putting finishing touches on this invitation.
          </p>
          <Link
            href="/"
            className="mt-6 rounded-full bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-white"
          >
            Explore Nimantrika
          </Link>
        </div>
      );
    }
  }

  const { likedBy: _omitLikedBy, ...invRest } = inv;
  const serialized: InvitationData = {
    ...invRest,
    _id: inv._id.toString(),
    userId: inv.userId.toString(),
    mainEventDate: inv.mainEventDate.toISOString(),
    createdAt: inv.createdAt?.toISOString(),
    updatedAt: inv.updatedAt?.toISOString(),
  };

  return (
    <>
      <SmoothScroll />
      {serialized.status === "published" && (
        <InviteViewTracker slug={serialized.slug} />
      )}
      <InvitationRenderer data={serialized} />
    </>
  );
}

export default function PublicInvitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={<InvitationLoader message="Unfolding your royal invitation..." />}
    >
      <PublicInviteContent params={params} />
    </Suspense>
  );
}
