import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { InvitationLoader } from "@/components/shared/InvitationLoader";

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
