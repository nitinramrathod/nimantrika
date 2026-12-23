import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { TemplatePreviewOverride } from "@/models/TemplatePreviewOverride";

export async function GET() {
  try {
    await connectDB();
    const docs = await TemplatePreviewOverride.find(
      {},
      { templateId: 1, previewImageUrl: 1 }
    ).lean();

    const previews: Record<string, string> = {};
    for (const doc of docs) {
      if (doc.templateId && doc.previewImageUrl) {
        previews[doc.templateId] = doc.previewImageUrl;
      }
    }

    return NextResponse.json({ previews });
  } catch (error) {
    console.error("GET /api/templates/previews error:", error);
    return NextResponse.json({ previews: {} });
  }
}
