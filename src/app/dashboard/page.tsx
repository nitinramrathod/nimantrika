import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

async function DashboardGate() {
  const session = await getAuthSession();
  if (!session?.user?.id) {
    redirect("/login");
  }

  return <DashboardClient userName={session.user.name || "Host"} />;
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[var(--text-muted)]">
              Loading your studio...
            </div>
          }
        >
          <DashboardGate />
        </Suspense>
      </main>
    </div>
  );
}
