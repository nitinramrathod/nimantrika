import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import {
  ensureCloudinaryFolder,
  generateSignedUploadParams,
} from "@/lib/cloudinary";

export async function POST(req: Request) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const folder =
      typeof body?.folder === "string" && body.folder.startsWith("nimantrika")
        ? body.folder
        : `nimantrika/invitations`;

    await ensureCloudinaryFolder(folder);
    const signed = generateSignedUploadParams(folder);
    return NextResponse.json(signed);
  } catch (error) {
    console.error("Cloudinary sign error:", error);
    return NextResponse.json(
      { error: "Cloudinary is not configured or failed to sign upload" },
      { status: 500 }
    );
  }
}
