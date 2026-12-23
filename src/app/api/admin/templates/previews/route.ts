import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthSession } from "@/lib/auth";
import { TemplatePreviewOverride } from "@/models/TemplatePreviewOverride";
import { deleteCloudinaryAssets } from "@/lib/cloudinary";

export async function GET() {
  try {
    const session = await getAuthSession();
    if (session?.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const docs = await TemplatePreviewOverride.find({}).lean();
    const previews: Record<string, { url: string; publicId?: string }> = {};
    for (const doc of docs) {
      previews[doc.templateId] = {
        url: doc.previewImageUrl,
        publicId: doc.previewPublicId,
      };
    }

    return NextResponse.json({ previews });
  } catch (error) {
    console.error("GET /api/admin/templates/previews error:", error);
    return NextResponse.json(
      { error: "Failed to load template previews" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getAuthSession();
    if (session?.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const templateId = String(body?.templateId || "").trim();
    const previewImageUrl = String(body?.previewImageUrl || "").trim();
    const previewPublicId = body?.previewPublicId
      ? String(body.previewPublicId).trim()
      : undefined;

    if (!templateId || !previewImageUrl) {
      return NextResponse.json(
        { error: "Template ID and preview image URL are required" },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await TemplatePreviewOverride.findOne({ templateId }).lean();
    if (
      existing?.previewPublicId &&
      existing.previewPublicId !== previewPublicId
    ) {
      await deleteCloudinaryAssets([existing.previewPublicId]).catch(() => {});
    }

    const updated = await TemplatePreviewOverride.findOneAndUpdate(
      { templateId },
      { templateId, previewImageUrl, previewPublicId },
      { upsert: true, new: true }
    ).lean();

    return NextResponse.json({
      preview: {
        templateId: updated.templateId,
        url: updated.previewImageUrl,
        publicId: updated.previewPublicId,
      },
    });
  } catch (error) {
    console.error("PUT /api/admin/templates/previews error:", error);
    return NextResponse.json(
      { error: "Failed to save template preview" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getAuthSession();
    if (session?.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const templateId = String(searchParams.get("templateId") || "").trim();
    if (!templateId) {
      return NextResponse.json(
        { error: "Template ID is required" },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await TemplatePreviewOverride.findOneAndDelete({
      templateId,
    }).lean();
    if (existing?.previewPublicId) {
      await deleteCloudinaryAssets([existing.previewPublicId]).catch(() => {});
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/templates/previews error:", error);
    return NextResponse.json(
      { error: "Failed to reset template preview" },
      { status: 500 }
    );
  }
}
