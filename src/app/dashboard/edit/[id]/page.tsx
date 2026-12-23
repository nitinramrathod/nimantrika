import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import mongoose from "mongoose";
import { getAuthSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Invitation } from "@/models/Invitation";
import { Rsvp } from "@/models/Rsvp";
import { Navbar } from "@/components/shared/Navbar";
import { InvitationBuilder } from "@/components/builder/InvitationBuilder";
import type { InvitationData, RsvpData } from "@/types/invitation";

export const metadata: Metadata = {
  title: "Edit Invitation",
  robots: { index: false, follow: false },
};

async function EditGate({ params }: { params: Promise<{ id: string }> }) {
  const session = await getAuthSession();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    notFound();
  }

  await connectDB();
  const inv = await Invitation.findById(id).lean();
  if (!inv) {
    notFound();
  }

  if (inv.userId.toString() !== session.user.id) {
    redirect("/dashboard");
  }

  const rsvpsRaw = await Rsvp.find({ invitationId: id })
    .sort({ createdAt: -1 })
    .lean();

  const { likedBy: _omitLikedBy, ...invRest } = inv;
  const serialized: InvitationData = {
    ...invRest,
    _id: inv._id.toString(),
    userId: inv.userId.toString(),
    mainEventDate: inv.mainEventDate.toISOString(),
    createdAt: inv.createdAt?.toISOString(),
    updatedAt: inv.updatedAt?.toISOString(),
  };

  const serializedRsvps: RsvpData[] = rsvpsRaw.map((r) => ({
    _id: r._id.toString(),
    invitationId: r.invitationId.toString(),
    guestName: r.guestName,
    phone: r.phone,
    attending: r.attending,
    guestCount: r.guestCount,
    message: r.message,
    createdAt: r.createdAt?.toISOString(),
  }));

  return (
    <InvitationBuilder
      mode="edit"
      initialData={serialized}
      rsvps={serializedRsvps}
    />
  );
}

export default function EditInvitationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense
        fallback={
          <div className="p-12 text-center text-sm text-[var(--text-muted)]">
            Loading invitation editor...
          </div>
        }
      >
        <EditGate params={params} />
      </Suspense>
    </div>
  );
}
