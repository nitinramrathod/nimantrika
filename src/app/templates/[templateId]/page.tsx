import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Edit3, Sparkles } from "lucide-react";
import { TEMPLATE_REGISTRY } from "@/templates/registry";
import { InvitationRenderer } from "@/templates/InvitationRenderer";
import { InvitationLoader } from "@/components/shared/InvitationLoader";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import type { InvitationData, TemplateId } from "@/types/invitation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ templateId: string }>;
}): Promise<Metadata> {
  const { templateId } = await params;
  const template = TEMPLATE_REGISTRY.find((t) => t.id === (templateId as TemplateId));
  if (!template) {
    return { title: "Template Not Found" };
  }
  return {
    title: `${template.name} — Invitation Template`,
    description: template.description,
    openGraph: {
      title: `${template.name} | Nimantrika`,
      description: template.tagline,
      images: [`/images/template-heroes/${template.id}.png`],
    },
  };
}

async function TemplatePreviewContent({
  params,
}: {
  params: Promise<{ templateId: string }>;
}) {
  const { templateId } = await params;
  const template = TEMPLATE_REGISTRY.find((t) => t.id === (templateId as TemplateId));

  if (!template) {
    notFound();
  }

  const sampleData: InvitationData = {
    ...template.defaultData,
    slug: template.sampleSlug,
    status: "published",
  };

  return (
    <div className="relative min-h-screen">
      <SmoothScroll />

      {/* Public Preview Action Bar */}
      <div className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[#1B1014]/90 px-4 py-2.5 text-white backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/#templates"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-amber-100 transition hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Templates
          </Link>
          <div className="flex items-center gap-2 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#E5C178]" />
            <span className="font-semibold">{template.name}</span>
            <span className="hidden text-amber-100/70 sm:inline">
              • Live Example Preview
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/invite/${template.sampleSlug}`}
            className="hidden rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-amber-100 transition hover:bg-white/10 sm:inline-flex"
          >
            Open Sample Link
          </Link>
          <Link
            href={`/dashboard/create?template=${template.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B8860B] px-4 py-1.5 text-xs font-bold text-[#1B1014] shadow-md transition hover:brightness-110"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Use &amp; Edit Template
          </Link>
        </div>
      </div>

      <InvitationRenderer data={sampleData} />
    </div>
  );
}

export default function TemplatePreviewPage({
  params,
}: {
  params: Promise<{ templateId: string }>;
}) {
  return (
    <Suspense
      fallback={<InvitationLoader message="Preparing template preview..." />}
    >
      <TemplatePreviewContent params={params} />
    </Suspense>
  );
}
