import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";
import { InvitationBuilder } from "@/components/builder/InvitationBuilder";
import type { TemplateId } from "@/types/invitation";

export const metadata: Metadata = {
  title: "Create Invitation",
  robots: { index: false, follow: false },
};

async function CreateGate({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const sp = await searchParams;
  const session = await getAuthSession();
  if (!session?.user?.id) {
    const callbackUrl = sp.template
      ? `/dashboard/create?template=${encodeURIComponent(sp.template)}`
      : "/dashboard/create";
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }
  const validTemplates: TemplateId[] = [
    "royal-mandap-3d",
    "wedify-editorial",
    "sage-polaroid",
    "core-memories",
    "celestial-noor",
    "banarasi-crimson",
    "udaipur-palace",
    "forest-sangeet",
    "royal-heritage",
    "modern-minimal",
    "modern-glass",
    "botanical-elegance",
    "bold-contemporary",
    "royal-marigold",
    "modern-velvet",
    "floral-pastel",
    "festive-minimal",
  ];
  const initialTemplateId = validTemplates.includes(sp.template as TemplateId)
    ? (sp.template as TemplateId)
    : "royal-marigold";

  return (
    <InvitationBuilder mode="create" initialTemplateId={initialTemplateId} />
  );
}

export default function CreateInvitationPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense
        fallback={
          <div className="p-12 text-center text-sm text-[var(--text-muted)]">
            Loading builder...
          </div>
        }
      >
        <CreateGate searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
