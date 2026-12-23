import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { InvitationLoader } from "@/components/shared/InvitationLoader";

export const metadata: Metadata = {
  title: "Admin Console",
  robots: { index: false, follow: false },
};

async function AdminGate() {
  const session = await getAuthSession();
  if (session?.user?.role !== "admin") {
    redirect("/login?callbackUrl=/admin");
  }
  return <AdminDashboardClient adminEmail={session.user.email || "Admin"} />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<InvitationLoader message="Loading Admin Console..." />}>
      <AdminGate />
    </Suspense>
  );
}
